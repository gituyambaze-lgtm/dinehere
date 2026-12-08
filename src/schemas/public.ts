import { z } from 'zod';

export const orderingModeSchema = z.enum(['dine_in', 'takeaway', 'delivery']);

export const searchParamsSchema = z.object({
  q: z.string().max(120).optional().default(''),
  city: z.string().max(80).optional().default(''),
  cuisine: z.string().max(80).optional().default(''),
  mode: orderingModeSchema.optional(),
  priceMax: z.coerce.number().int().min(0).max(500000).optional(),
  minRating: z.coerce.number().min(0).max(5).optional(),
  maxDistanceKm: z.coerce.number().min(0.5).max(100).optional(),
  openNow: z.boolean().optional().default(false),
  dietary: z.string().max(80).optional().default(''),
  sort: z.enum(['relevance', 'distance', 'rating', 'price_asc', 'price_desc']).optional().default('relevance'),
  view: z.enum(['grid', 'list', 'map']).optional().default('grid'),
  page: z.coerce.number().int().min(1).max(100).optional().default(1),
});

export type SearchFilterState = z.infer<typeof searchParamsSchema>;

export const partnershipRequestSchema = z
  .object({
    businessName: z.string().trim().min(2, 'Enter your restaurant or business name').max(120),
    contactPerson: z.string().trim().min(2, 'Enter the primary contact person name').max(100),
    email: z
      .string()
      .trim()
      .email('Enter a valid email address')
      .max(160)
      .optional()
      .or(z.literal('')),
    phone: z
      .string()
      .trim()
      .regex(/^[+0-9\s()-]{7,24}$/, 'Enter a valid phone number')
      .optional()
      .or(z.literal('')),
    requestType: z.enum(['demo', 'onboarding', 'multi_branch_partnership', 'integration_inquiry']),
    restaurantType: z.string().max(80).optional().default(''),
    branchCount: z.string().max(40).optional().default(''),
    city: z.string().max(80).optional().default(''),
    website: z
      .string()
      .trim()
      .max(200)
      .refine(
        (val) => !val || /^https?:\/\//i.test(val) || /^[a-z0-9.-]+\.[a-z]{2,}/i.test(val),
        'Enter a valid website domain or URL',
      )
      .optional()
      .or(z.literal('')),
    serviceModes: z.array(orderingModeSchema).optional().default([]),
    goals: z.array(z.string().max(80)).optional().default([]),
    challenges: z.array(z.string().max(120)).optional().default([]),
    notes: z.string().trim().max(500, 'Notes cannot exceed 500 characters').optional().default(''),
    preferredContactTime: z.string().max(60).optional().default(''),
    privacyAccepted: z.literal(true, {
      errorMap: () => ({ message: 'Please acknowledge the privacy notice to submit this inquiry' }),
    }),
    // Optional consent — never prechecked and never mandatory
    promotionalOptIn: z.boolean().default(false),
    // Honeypot anti-abuse field
    companyFax: z.string().max(0).optional().default(''),
  })
  .refine((data) => Boolean(data.email?.trim() || data.phone?.trim()), {
    message: 'Provide at least one usable contact method (email or phone)',
    path: ['email'],
  });

export type PartnershipRequestInput = z.infer<typeof partnershipRequestSchema>;

export const cookiePreferencesSchema = z.object({
  necessary: z.literal(true),
  functional: z.boolean(),
  analytics: z.boolean(),
  marketing: z.boolean(),
  policyVersion: z.string().min(1),
  updatedAt: z.string().min(1),
});
