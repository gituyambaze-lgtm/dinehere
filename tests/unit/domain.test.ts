import { describe, expect, it } from 'vitest';
import { calculateDistanceKm, formatDistanceKm, formatMoney } from '@/lib/format';
import { computeBranchOpeningStatus } from '@/lib/hours';
import { isSafeHttpUrl, safeExternalUrl, sanitizeText } from '@/lib/sanitize';
import { partnershipRequestSchema } from '@/schemas/public';
import type { OperatingHourEntry } from '@/types/domain';

const DAILY_HOURS: OperatingHourEntry[] = [0, 1, 2, 3, 4, 5, 6].map((dayOfWeek) => ({
  dayOfWeek,
  dayLabel: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'][dayOfWeek]!,
  openTime: '08:00',
  closeTime: '22:00',
  isClosed: dayOfWeek === 0, // Closed Sundays
}));

describe('Formatting and sanitization utilities', () => {
  it('formats RWF integer minor amounts consistently', () => {
    expect(formatMoney(5000)).toBe('RWF 5,000');
    expect(formatMoney(12500, 'RWF')).toBe('RWF 12,500');
  });

  it('computes distance in km accurately', () => {
    const dist = calculateDistanceKm(-1.9536, 30.0606, -1.9565, 30.1044);
    expect(dist).toBeGreaterThan(4);
    expect(dist).toBeLessThan(6);
    expect(formatDistanceKm(dist)).toMatch(/km$/);
    expect(formatDistanceKm(undefined)).toBeNull();
  });

  it('sanitizes HTML/scripts and blocks unsafe javascript URLs', () => {
    expect(sanitizeText('<script>alert(1)</script><b>Grilled</b> Chicken')).toBe('Grilled Chicken');
    expect(isSafeHttpUrl('javascript:alert(1)')).toBe(false);
    expect(isSafeHttpUrl('https://dinehere.rw')).toBe(true);
    expect(safeExternalUrl('javascript:alert(1)')).toBeUndefined();
    expect(safeExternalUrl('example.rw')).toBe('https://example.rw');
  });
});

describe('Opening status calculation (Africa/Kigali)', () => {
  it('detects open status during Africa/Kigali operating hours', () => {
    // 2026-12-07 is Monday; 12:00 UTC = 14:00 CAT (Africa/Kigali UTC+2)
    const mondayAfternoon = new Date('2026-12-07T12:00:00Z');
    const result = computeBranchOpeningStatus(
      {
        isActive: true,
        timezone: 'Africa/Kigali',
        operatingHours: DAILY_HOURS,
        exceptionalClosures: [],
      },
      mondayAfternoon,
    );
    expect(result.isOpen).toBe(true);
    expect(result.label).toBe('Open now');
  });

  it('detects closed status on scheduled closed day (Sunday)', () => {
    const sundayAfternoon = new Date('2026-12-06T12:00:00Z');
    const result = computeBranchOpeningStatus(
      {
        isActive: true,
        timezone: 'Africa/Kigali',
        operatingHours: DAILY_HOURS,
        exceptionalClosures: [],
      },
      sundayAfternoon,
    );
    expect(result.isOpen).toBe(false);
    expect(result.label).toBe('Closed today');
  });

  it('respects exceptional closures over regular weekly hours', () => {
    const mondayAfternoon = new Date('2026-12-07T12:00:00Z');
    const result = computeBranchOpeningStatus(
      {
        isActive: true,
        timezone: 'Africa/Kigali',
        operatingHours: DAILY_HOURS,
        exceptionalClosures: [{ date: '2026-12-07', reason: 'Staff training', isClosed: true }],
      },
      mondayAfternoon,
    );
    expect(result.isOpen).toBe(false);
    expect(result.detail).toContain('Staff training');
  });

  it('handles inactive branches and missing hours honestly', () => {
    expect(
      computeBranchOpeningStatus({
        isActive: false,
        timezone: 'Africa/Kigali',
        operatingHours: DAILY_HOURS,
        exceptionalClosures: [],
      }).label,
    ).toBe('Unavailable');

    expect(
      computeBranchOpeningStatus({
        isActive: true,
        timezone: 'Africa/Kigali',
        operatingHours: [],
        exceptionalClosures: [],
      }).isIndeterminate,
    ).toBe(true);
  });
});

describe('Partnership request Zod validation', () => {
  it('requires business name, contact person, at least one contact method, and privacy acknowledgement', () => {
    const missingContact = partnershipRequestSchema.safeParse({
      businessName: 'Kigali Bistro',
      contactPerson: 'Alice M.',
      email: '',
      phone: '',
      requestType: 'demo',
      privacyAccepted: true,
    });
    expect(missingContact.success).toBe(false);

    const valid = partnershipRequestSchema.safeParse({
      businessName: 'Kigali Bistro',
      contactPerson: 'Alice M.',
      email: 'alice@example.rw',
      phone: '',
      requestType: 'demo',
      privacyAccepted: true,
    });
    expect(valid.success).toBe(true);
    if (valid.success) {
      expect(valid.data.promotionalOptIn).toBe(false);
    }
  });
});
