import { APP_CONFIG } from '@/config/env';
import { partnershipRequestSchema, type PartnershipRequestInput } from '@/schemas/public';
import { getSupabaseClient } from '@/services/supabase';

export interface PartnershipSubmissionResponse {
  ok: boolean;
  referenceId?: string;
  errorCode?:
    | 'VALIDATION_ERROR'
    | 'DUPLICATE_SUBMISSION'
    | 'RATE_LIMITED'
    | 'BACKEND_UNAVAILABLE'
    | 'SERVER_ERROR';
  message: string;
}

const SUBMISSION_HISTORY_KEY = 'dinehere-partnership-submissions';
const RATE_LIMIT_WINDOW_MS = 60_000;

function computePayloadDigest(input: PartnershipRequestInput): string {
  const key = [
    input.businessName.toLowerCase().trim(),
    input.contactPerson.toLowerCase().trim(),
    (input.email ?? '').toLowerCase().trim(),
    (input.phone ?? '').trim(),
    input.requestType,
  ].join('|');
  let hash = 0;
  for (let i = 0; i < key.length; i += 1) {
    hash = (hash * 31 + key.charCodeAt(i)) | 0;
  }
  return `dig_${Math.abs(hash).toString(36)}`;
}

interface RecentSubmissionRecord {
  digest: string;
  timestamp: number;
}

function readRecentSubmissions(): RecentSubmissionRecord[] {
  try {
    const raw = window.sessionStorage.getItem(SUBMISSION_HISTORY_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function recordSubmission(digest: string): void {
  try {
    const existing = readRecentSubmissions().filter(
      (r) => Date.now() - r.timestamp < 15 * 60_000,
    );
    existing.push({ digest, timestamp: Date.now() });
    window.sessionStorage.setItem(SUBMISSION_HISTORY_KEY, JSON.stringify(existing));
  } catch {
    // Ignore storage write errors
  }
}

export async function submitPartnershipRequest(
  rawInput: PartnershipRequestInput,
): Promise<PartnershipSubmissionResponse> {
  const parsed = partnershipRequestSchema.safeParse(rawInput);
  if (!parsed.success) {
    return {
      ok: false,
      errorCode: 'VALIDATION_ERROR',
      message: parsed.error.issues[0]?.message ?? 'Please check the required form fields.',
    };
  }

  // Honeypot anti-abuse check
  if (parsed.data.companyFax && parsed.data.companyFax.length > 0) {
    return {
      ok: false,
      errorCode: 'VALIDATION_ERROR',
      message: 'Submission could not be processed.',
    };
  }

  const digest = computePayloadDigest(parsed.data);
  const recent = readRecentSubmissions();
  const now = Date.now();

  if (recent.some((entry) => entry.digest === digest && now - entry.timestamp < 15 * 60_000)) {
    return {
      ok: false,
      errorCode: 'DUPLICATE_SUBMISSION',
      message:
        'A request with these same contact details was already submitted recently. Please wait before resending.',
    };
  }

  if (recent.some((entry) => now - entry.timestamp < RATE_LIMIT_WINDOW_MS)) {
    return {
      ok: false,
      errorCode: 'RATE_LIMITED',
      message: 'Please wait a moment before sending another partnership inquiry.',
    };
  }

  const supabase = getSupabaseClient();
  if (supabase) {
    const idempotencyKey = `${digest}_${Math.floor(now / 60_000)}`;
    const { data, error } = await supabase.rpc('submit_partnership_request', {
      p_business_name: parsed.data.businessName,
      p_contact_person: parsed.data.contactPerson,
      p_email: parsed.data.email || null,
      p_phone: parsed.data.phone || null,
      p_request_type: parsed.data.requestType,
      p_restaurant_type: parsed.data.restaurantType || null,
      p_branch_count: parsed.data.branchCount || null,
      p_city: parsed.data.city || null,
      p_website: parsed.data.website || null,
      p_service_modes: parsed.data.serviceModes,
      p_goals: parsed.data.goals,
      p_challenges: parsed.data.challenges,
      p_notes: parsed.data.notes || null,
      p_preferred_contact_time: parsed.data.preferredContactTime || null,
      p_promotional_opt_in: parsed.data.promotionalOptIn,
      p_idempotency_key: idempotencyKey,
    });

    if (error) {
      if (error.message.includes('duplicate') || error.code === '23505') {
        return {
          ok: false,
          errorCode: 'DUPLICATE_SUBMISSION',
          message: 'This partnership request was already received.',
        };
      }
      return {
        ok: false,
        errorCode: 'SERVER_ERROR',
        message: 'We could not save your request right now. Please try again shortly.',
      };
    }

    recordSubmission(digest);
    const ref =
      typeof data === 'object' && data && 'reference_code' in data
        ? String((data as { reference_code: unknown }).reference_code)
        : `PR-${digest.slice(4, 10).toUpperCase()}`;

    return {
      ok: true,
      referenceId: ref,
      message: 'Your partnership inquiry has been recorded. Thank you for reaching out to DineHere.',
    };
  }

  // Never simulate fake success in production without a configured backend
  if (!APP_CONFIG.enableDevFixtures) {
    return {
      ok: false,
      errorCode: 'BACKEND_UNAVAILABLE',
      message:
        'Live partnership submission requires a configured backend environment. No inquiry was transmitted.',
    };
  }

  return {
    ok: false,
    errorCode: 'BACKEND_UNAVAILABLE',
    message:
      'Running in local preview without Supabase credentials. Connect VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to submit live partnership inquiries.',
  };
}
