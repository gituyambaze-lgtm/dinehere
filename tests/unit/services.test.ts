import { describe, expect, it } from 'vitest';
import {
  getActiveLegalDocuments,
  getActivePolicyBySlug,
  getPolicyArchiveVersion,
} from '@/services/legalService';
import { submitPartnershipRequest } from '@/services/partnershipsService';
import { getRestaurantBySlug, searchRestaurants } from '@/services/restaurantsService';

describe('Restaurants service', () => {
  it('returns published fixture restaurants in dev/test and supports filtering', async () => {
    const all = await searchRestaurants({});
    expect(all.totalCount).toBeGreaterThanOrEqual(4);

    const rubavu = await searchRestaurants({ city: 'Rubavu' });
    expect(rubavu.items.every((i) => i.restaurant.city === 'Rubavu')).toBe(true);

    const pizza = await searchRestaurants({ cuisine: 'Pizza' });
    expect(pizza.items.length).toBeGreaterThanOrEqual(1);

    const noMatches = await searchRestaurants({ q: 'nonexistent-dish-xyz-999' });
    expect(noMatches.totalCount).toBe(0);
    expect(noMatches.items).toHaveLength(0);
  });

  it('resolves valid restaurant slugs and returns null for invalid slugs', async () => {
    const found = await getRestaurantBySlug('kigali-garden-kitchen');
    expect(found.restaurant).not.toBeNull();
    expect(found.restaurant?.supportsReservations).toBe(false);

    const missing = await getRestaurantBySlug('does-not-exist-slug');
    expect(missing.restaurant).toBeNull();
  });

  it('supports request cancellation via AbortSignal', async () => {
    const controller = new AbortController();
    controller.abort();
    await expect(searchRestaurants({}, null, controller.signal)).rejects.toThrow();
  });
});

describe('Legal document lifecycle service', () => {
  it('serves only published documents on active routes and hides drafts', () => {
    const active = getActiveLegalDocuments();
    expect(active.length).toBeGreaterThanOrEqual(10);
    expect(active.every((d) => d.status === 'published')).toBe(true);

    expect(getActivePolicyBySlug('internal-unreleased-draft')).toBeNull();
    expect(getActivePolicyBySlug('cookie-policy')?.title).toBe('Cookie Policy');
  });

  it('serves superseded archive versions via archive lookup', () => {
    const archived = getPolicyArchiveVersion('terms-of-service', '0.9-preview');
    expect(archived).not.toBeNull();
    expect(archived?.status).toBe('superseded');
  });
});

describe('Partnership submission boundary', () => {
  it('never fakes a live submission when Supabase backend is unconfigured', async () => {
    const res = await submitPartnershipRequest({
      businessName: 'Test Venue',
      contactPerson: 'Jean',
      email: 'jean@example.rw',
      phone: '',
      requestType: 'demo',
      restaurantType: '',
      branchCount: '',
      city: 'Kigali',
      website: '',
      serviceModes: [],
      goals: [],
      challenges: [],
      notes: '',
      preferredContactTime: '',
      privacyAccepted: true,
      promotionalOptIn: false,
      companyFax: '',
    });

    expect(res.ok).toBe(false);
    expect(res.errorCode).toBe('BACKEND_UNAVAILABLE');
  });

  it('blocks honeypot bot submissions', async () => {
    const res = await submitPartnershipRequest({
      businessName: 'Bot Venue',
      contactPerson: 'Bot',
      email: 'bot@example.rw',
      phone: '',
      requestType: 'demo',
      restaurantType: '',
      branchCount: '',
      city: 'Kigali',
      website: '',
      serviceModes: [],
      goals: [],
      challenges: [],
      notes: '',
      preferredContactTime: '',
      privacyAccepted: true,
      promotionalOptIn: false,
      companyFax: '12345',
    });

    expect(res.ok).toBe(false);
    expect(res.errorCode).toBe('VALIDATION_ERROR');
  });
});
