import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { partnershipRequestSchema, type PartnershipRequestInput } from '@/schemas/public';
import { AVAILABLE_CITIES } from '@/services/fixtures/restaurants';
import {
  submitPartnershipRequest,
  type PartnershipSubmissionResponse,
} from '@/services/partnershipsService';

const GOAL_OPTIONS = [
  'QR Table Ordering',
  'Digital Menu Management',
  'Live Staff & Kitchen Queue',
  'Multi-Branch Oversight',
  'Consent CRM & Loyalty (Planned)',
];

const CHALLENGE_OPTIONS = [
  'Updating paper menus and prices',
  'Coordinating table orders and kitchen handoff',
  'Managing multiple branches consistently',
  'Understanding repeat customer visits',
];

export interface PartnershipFormProps {
  defaultRequestType?: PartnershipRequestInput['requestType'];
  defaultPlanNote?: string;
}

export function PartnershipForm({
  defaultRequestType = 'demo',
  defaultPlanNote = '',
}: PartnershipFormProps) {
  const [showOptional, setShowOptional] = useState(false);
  const [submissionResult, setSubmissionResult] = useState<PartnershipSubmissionResponse | null>(
    null,
  );

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<PartnershipRequestInput>({
    resolver: zodResolver(partnershipRequestSchema),
    defaultValues: {
      businessName: '',
      contactPerson: '',
      email: '',
      phone: '',
      requestType: defaultRequestType,
      restaurantType: '',
      branchCount: '',
      city: 'Kigali',
      website: '',
      serviceModes: [],
      goals: [],
      challenges: [],
      notes: defaultPlanNote ? `Interested in plan: ${defaultPlanNote}. ` : '',
      preferredContactTime: '',
      privacyAccepted: undefined as unknown as true,
      promotionalOptIn: false,
      companyFax: '',
    },
  });

  const notesValue = watch('notes') ?? '';

  const onSubmit = async (values: PartnershipRequestInput) => {
    setSubmissionResult(null);
    const result = await submitPartnershipRequest(values);
    setSubmissionResult(result);
    if (result.ok) {
      reset();
    }
  };

  if (submissionResult?.ok) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-card border border-brand-orange bg-surface p-6 sm:p-8"
      >
        <div className="flex items-start gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary text-primary-ink">
            <Icon name="success" size="lg" />
          </div>
          <div className="space-y-2">
            <h3 className="dh-h3">Partnership request received</h3>
            <p className="text-sm text-ink-muted">{submissionResult.message}</p>
            {submissionResult.referenceId && (
              <p className="text-xs font-semibold text-ink tabular-nums">
                Reference ID: {submissionResult.referenceId}
              </p>
            )}
            <div className="pt-3">
              <Button variant="secondary" size="sm" onClick={() => setSubmissionResult(null)}>
                Submit another inquiry
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="space-y-5 rounded-card border border-border bg-surface p-5 sm:p-6"
    >
      <div>
        <h3 className="dh-h3">Business Partnership &amp; Demo Request</h3>
        <p className="mt-1 text-sm text-ink-muted">
          Tell us about your restaurant. Only essential contact details are required upfront.
        </p>
      </div>

      {submissionResult && !submissionResult.ok && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-control border border-brand-orange bg-surface-warm p-3.5 text-sm text-ink"
        >
          <Icon name="warning" size="md" className="mt-0.5 text-brand-orange" />
          <div>
            <p className="font-semibold">Unable to complete submission</p>
            <p className="mt-0.5 text-xs text-ink-muted">{submissionResult.message}</p>
          </div>
        </div>
      )}

      {/* Honeypot anti-abuse field */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="companyFax">Company Fax</label>
        <input id="companyFax" type="text" tabIndex={-1} autoComplete="off" {...register('companyFax')} />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="businessName" className="mb-1.5 block text-sm font-medium text-ink">
            Business / Restaurant Name <span className="text-accent-text">*</span>
          </label>
          <input
            id="businessName"
            type="text"
            required
            placeholder="e.g., Kigali Garden Kitchen"
            aria-invalid={Boolean(errors.businessName)}
            {...register('businessName')}
            className="min-h-[44px] w-full rounded-control border border-border-strong bg-surface-elevated px-3 text-sm text-ink"
          />
          {errors.businessName && (
            <p className="mt-1 border-l-2 border-brand-orange pl-2 text-xs font-medium text-ink">{errors.businessName.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="contactPerson" className="mb-1.5 block text-sm font-medium text-ink">
            Contact Person <span className="text-accent-text">*</span>
          </label>
          <input
            id="contactPerson"
            type="text"
            required
            placeholder="Full name"
            aria-invalid={Boolean(errors.contactPerson)}
            {...register('contactPerson')}
            className="min-h-[44px] w-full rounded-control border border-border-strong bg-surface-elevated px-3 text-sm text-ink"
          />
          {errors.contactPerson && (
            <p className="mt-1 border-l-2 border-brand-orange pl-2 text-xs font-medium text-ink">{errors.contactPerson.message}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-ink">
            Business Email <span className="text-xs font-normal text-ink-muted">(email or phone required)</span>
          </label>
          <input
            id="email"
            type="email"
            inputMode="email"
            placeholder="name@yourrestaurant.rw"
            aria-invalid={Boolean(errors.email)}
            {...register('email')}
            className="min-h-[44px] w-full rounded-control border border-border-strong bg-surface-elevated px-3 text-sm text-ink"
          />
          {errors.email && (
            <p className="mt-1 border-l-2 border-brand-orange pl-2 text-xs font-medium text-ink">{errors.email.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="phone" className="mb-1.5 block text-sm font-medium text-ink">
            Phone Number
          </label>
          <input
            id="phone"
            type="tel"
            inputMode="tel"
            placeholder="+250 7XX XXX XXX"
            aria-invalid={Boolean(errors.phone)}
            {...register('phone')}
            className="min-h-[44px] w-full rounded-control border border-border-strong bg-surface-elevated px-3 text-sm text-ink"
          />
          {errors.phone && (
            <p className="mt-1 border-l-2 border-brand-orange pl-2 text-xs font-medium text-ink">{errors.phone.message}</p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="requestType" className="mb-1.5 block text-sm font-medium text-ink">
          Request Type <span className="text-accent-text">*</span>
        </label>
        <select
          id="requestType"
          {...register('requestType')}
          className="min-h-[44px] w-full rounded-control border border-border-strong bg-surface-elevated px-3 text-sm text-ink"
        >
          <option value="demo">Product Demo &amp; Consultation</option>
          <option value="onboarding">Restaurant Pilot Onboarding</option>
          <option value="multi_branch_partnership">Multi-Branch Partnership</option>
          <option value="integration_inquiry">POS / Payment / Technical Inquiry</option>
        </select>
      </div>

      {/* Progressive disclosure for optional details */}
      <div className="border-t border-border pt-4">
        <button
          type="button"
          onClick={() => setShowOptional((v) => !v)}
          aria-expanded={showOptional}
          className="inline-flex min-h-[40px] items-center gap-2 text-sm font-semibold text-ink hover:text-brand-orange"
        >
          <Icon
            name="chevronDown"
            size="sm"
            className={showOptional ? 'rotate-180 transition-transform' : 'transition-transform'}
          />
          <span>{showOptional ? 'Hide optional venue details' : 'Add optional venue & workflow details'}</span>
        </button>

        {showOptional && (
          <div className="mt-4 space-y-4 rounded-card border border-border bg-surface-elevated p-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div>
                <label htmlFor="restaurantType" className="mb-1.5 block text-xs font-medium text-ink">
                  Venue Type
                </label>
                <select
                  id="restaurantType"
                  {...register('restaurantType')}
                  className="min-h-[40px] w-full rounded-control border border-border bg-surface px-3 text-sm text-ink"
                >
                  <option value="">Select type</option>
                  <option value="Independent Café">Independent Café</option>
                  <option value="Casual Dining">Casual Dining</option>
                  <option value="Multi-Branch Restaurant">Multi-Branch Restaurant</option>
                  <option value="Hospitality / Hotel F&B">Hospitality / Hotel F&amp;B</option>
                </select>
              </div>

              <div>
                <label htmlFor="branchCount" className="mb-1.5 block text-xs font-medium text-ink">
                  Number of Branches
                </label>
                <select
                  id="branchCount"
                  {...register('branchCount')}
                  className="min-h-[40px] w-full rounded-control border border-border bg-surface px-3 text-sm text-ink"
                >
                  <option value="">Select</option>
                  <option value="1">1 branch</option>
                  <option value="2-5">2–5 branches</option>
                  <option value="6+">6+ branches</option>
                </select>
              </div>

              <div>
                <label htmlFor="city" className="mb-1.5 block text-xs font-medium text-ink">
                  City
                </label>
                <select
                  id="city"
                  {...register('city')}
                  className="min-h-[40px] w-full rounded-control border border-border bg-surface px-3 text-sm text-ink"
                >
                  {AVAILABLE_CITIES.map((city) => (
                    <option key={city} value={city}>
                      {city}
                    </option>
                  ))}
                  <option value="Outside Rwanda">Outside Rwanda</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="website" className="mb-1.5 block text-xs font-medium text-ink">
                  Website (optional)
                </label>
                <input
                  id="website"
                  type="url"
                  placeholder="https://yourrestaurant.rw"
                  {...register('website')}
                  className="min-h-[40px] w-full rounded-control border border-border bg-surface px-3 text-sm text-ink"
                />
                {errors.website && (
                  <p className="mt-1 border-l-2 border-brand-orange pl-2 text-xs text-ink">{errors.website.message}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="preferredContactTime"
                  className="mb-1.5 block text-xs font-medium text-ink"
                >
                  Preferred Contact Window
                </label>
                <select
                  id="preferredContactTime"
                  {...register('preferredContactTime')}
                  className="min-h-[40px] w-full rounded-control border border-border bg-surface px-3 text-sm text-ink"
                >
                  <option value="">Any business hours (CAT)</option>
                  <option value="Morning (08:30–12:00)">Morning (08:30–12:00)</option>
                  <option value="Afternoon (14:00–17:30)">Afternoon (14:00–17:30)</option>
                </select>
              </div>
            </div>

            <fieldset>
              <legend className="mb-2 text-xs font-medium text-ink">Service Modes Offered</legend>
              <div className="flex flex-wrap gap-4 text-sm">
                {[
                  { value: 'dine_in', label: 'Dine-in' },
                  { value: 'takeaway', label: 'Takeaway' },
                  { value: 'delivery', label: 'Delivery' },
                ].map((m) => (
                  <label key={m.value} className="inline-flex cursor-pointer items-center gap-2">
                    <input
                      type="checkbox"
                      value={m.value}
                      {...register('serviceModes')}
                      className="h-4 w-4 accent-[#F4511E]"
                    />
                    <span>{m.label}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <fieldset>
              <legend className="mb-2 text-xs font-medium text-ink">Goals &amp; Interests</legend>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 text-xs">
                {GOAL_OPTIONS.map((goal) => (
                  <label key={goal} className="inline-flex cursor-pointer items-center gap-2">
                    <input
                      type="checkbox"
                      value={goal}
                      {...register('goals')}
                      className="h-4 w-4 accent-[#F4511E]"
                    />
                    <span>{goal}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <fieldset>
              <legend className="mb-2 text-xs font-medium text-ink">Current Operational Challenges</legend>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 text-xs">
                {CHALLENGE_OPTIONS.map((ch) => (
                  <label key={ch} className="inline-flex cursor-pointer items-center gap-2">
                    <input
                      type="checkbox"
                      value={ch}
                      {...register('challenges')}
                      className="h-4 w-4 accent-[#F4511E]"
                    />
                    <span>{ch}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <div>
              <div className="mb-1 flex items-center justify-between">
                <label htmlFor="notes" className="text-xs font-medium text-ink">
                  Additional Notes
                </label>
                <span className="text-[11px] text-ink-muted tabular-nums">
                  {notesValue.length}/500
                </span>
              </div>
              <textarea
                id="notes"
                rows={3}
                maxLength={500}
                placeholder="Share anything helpful about your branches, menu size, or timeline."
                {...register('notes')}
                className="w-full rounded-control border border-border bg-surface p-3 text-sm text-ink"
              />
            </div>
          </div>
        )}
      </div>

      {/* Privacy & non-prechecked marketing consent */}
      <div className="space-y-3 border-t border-border pt-4 text-xs">
        <label className="flex cursor-pointer items-start gap-2.5">
          <input
            type="checkbox"
            {...register('privacyAccepted')}
            className="mt-0.5 h-4 w-4 shrink-0 accent-[#F4511E]"
          />
          <span className="text-ink-muted">
            I acknowledge that DineHere will use this information solely to respond to my business
            inquiry in accordance with the{' '}
            <Link to="/legal/privacy-policy" className="font-medium text-ink underline">
              Privacy Policy
            </Link>
            . <span className="text-accent-text">*</span>
          </span>
        </label>
        {errors.privacyAccepted && (
          <p className="border-l-2 border-brand-orange pl-2 text-xs font-medium text-ink">{errors.privacyAccepted.message}</p>
        )}

        <label className="flex cursor-pointer items-start gap-2.5">
          <input
            type="checkbox"
            {...register('promotionalOptIn')}
            className="mt-0.5 h-4 w-4 shrink-0 accent-[#F4511E]"
          />
          <span className="text-ink-muted">
            Optional: I would also like to receive occasional product updates from DineHere. (Never
            required to request a demo.)
          </span>
        </label>
      </div>

      <Button type="submit" variant="primary" size="lg" isLoading={isSubmitting} loadingText="Submitting..." className="w-full">
        <span>Submit Partnership Request</span>
        <Icon name="arrowRight" size="sm" />
      </Button>
    </form>
  );
}
