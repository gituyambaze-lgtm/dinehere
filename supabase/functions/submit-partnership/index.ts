// Supabase Edge Function contract for server-side validated partnership submissions.
// Deployable when Supabase project and lawful hosting region are approved (DH-14).

export interface PartnershipPayload {
  businessName: string;
  contactPerson: string;
  email?: string;
  phone?: string;
  requestType: 'demo' | 'onboarding' | 'multi_branch_partnership' | 'integration_inquiry';
  notes?: string;
  promotionalOptIn?: boolean;
}

export function validatePartnershipPayload(body: unknown): { ok: true; data: PartnershipPayload } | { ok: false; error: string } {
  if (!body || typeof body !== 'object') {
    return { ok: false, error: 'Malformed JSON body' };
  }
  const obj = body as Record<string, unknown>;
  const businessName = typeof obj.businessName === 'string' ? obj.businessName.trim() : '';
  const contactPerson = typeof obj.contactPerson === 'string' ? obj.contactPerson.trim() : '';
  const email = typeof obj.email === 'string' ? obj.email.trim() : '';
  const phone = typeof obj.phone === 'string' ? obj.phone.trim() : '';

  if (businessName.length < 2 || contactPerson.length < 2) {
    return { ok: false, error: 'Business name and contact person are required.' };
  }
  if (!email && !phone) {
    return { ok: false, error: 'Provide either a valid email or phone number.' };
  }

  return {
    ok: true,
    data: {
      businessName,
      contactPerson,
      email: email || undefined,
      phone: phone || undefined,
      requestType: (obj.requestType as PartnershipPayload['requestType']) ?? 'demo',
      notes: typeof obj.notes === 'string' ? obj.notes.slice(0, 500) : undefined,
      promotionalOptIn: Boolean(obj.promotionalOptIn),
    },
  };
}
