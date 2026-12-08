import type { BranchSummary, ExceptionalClosure } from '@/types/domain';

export interface OpeningStatusResult {
  isOpen: boolean;
  label: string;
  detail: string;
  isIndeterminate: boolean;
}

const KIGALI_TIMEZONE = 'Africa/Kigali';

function getTimeInTimezone(
  now: Date,
  timezone: string,
): { dayOfWeek: number; minutesSinceMidnight: number; isoDate: string } {
  const formatter = new Intl.DateTimeFormat('en-CA', {
    timeZone: timezone || KIGALI_TIMEZONE,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });

  const parts = formatter.formatToParts(now);
  const map: Record<string, string> = {};
  for (const part of parts) {
    map[part.type] = part.value;
  }

  const weekdayMap: Record<string, number> = {
    Sun: 0,
    Mon: 1,
    Tue: 2,
    Wed: 3,
    Thu: 4,
    Fri: 5,
    Sat: 6,
  };

  const hour = Number(map.hour === '24' ? '0' : map.hour ?? '0');
  const minute = Number(map.minute ?? '0');
  const isoDate = `${map.year}-${map.month}-${map.day}`;

  return {
    dayOfWeek: weekdayMap[map.weekday ?? 'Mon'] ?? 1,
    minutesSinceMidnight: hour * 60 + minute,
    isoDate,
  };
}

function parseTimeToMinutes(hhmm: string): number | null {
  const match = /^(\d{2}):(\d{2})$/.exec(hhmm.trim());
  if (!match) return null;
  const h = Number(match[1]);
  const m = Number(match[2]);
  if (h < 0 || h > 23 || m < 0 || m > 59) return null;
  return h * 60 + m;
}

export function formatReadableTime(hhmm: string): string {
  const mins = parseTimeToMinutes(hhmm);
  if (mins === null) return hhmm;
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  const period = h >= 12 ? 'PM' : 'AM';
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12}:${String(m).padStart(2, '0')} ${period}`;
}

export function computeBranchOpeningStatus(
  branch: Pick<BranchSummary, 'isActive' | 'timezone' | 'operatingHours' | 'exceptionalClosures'>,
  now: Date = new Date(),
): OpeningStatusResult {
  if (!branch.isActive) {
    return {
      isOpen: false,
      label: 'Unavailable',
      detail: 'Branch is temporarily inactive',
      isIndeterminate: false,
    };
  }

  if (!branch.operatingHours || branch.operatingHours.length === 0) {
    return {
      isOpen: false,
      label: 'Hours unavailable',
      detail: 'Operating schedule not published',
      isIndeterminate: true,
    };
  }

  const tz = branch.timezone || KIGALI_TIMEZONE;
  const local = getTimeInTimezone(now, tz);

  const exception: ExceptionalClosure | undefined = branch.exceptionalClosures.find(
    (c) => c.date === local.isoDate,
  );

  if (exception) {
    if (exception.isClosed) {
      return {
        isOpen: false,
        label: 'Closed today',
        detail: exception.reason || 'Exceptional closure',
        isIndeterminate: false,
      };
    }
    if (exception.openTime && exception.closeTime) {
      const openMin = parseTimeToMinutes(exception.openTime);
      const closeMin = parseTimeToMinutes(exception.closeTime);
      if (openMin !== null && closeMin !== null) {
        const isWithin =
          closeMin > openMin
            ? local.minutesSinceMidnight >= openMin && local.minutesSinceMidnight < closeMin
            : local.minutesSinceMidnight >= openMin || local.minutesSinceMidnight < closeMin;
        return {
          isOpen: isWithin,
          label: isWithin ? 'Open now' : 'Closed',
          detail: isWithin
            ? `Special hours until ${formatReadableTime(exception.closeTime)}`
            : `Special hours ${formatReadableTime(exception.openTime)} – ${formatReadableTime(exception.closeTime)}`,
          isIndeterminate: false,
        };
      }
    }
  }

  const todayEntry = branch.operatingHours.find((h) => h.dayOfWeek === local.dayOfWeek);
  if (!todayEntry || todayEntry.isClosed) {
    return {
      isOpen: false,
      label: 'Closed today',
      detail: 'Check weekly schedule',
      isIndeterminate: false,
    };
  }

  const openMin = parseTimeToMinutes(todayEntry.openTime);
  const closeMin = parseTimeToMinutes(todayEntry.closeTime);
  if (openMin === null || closeMin === null) {
    return {
      isOpen: false,
      label: 'Hours unavailable',
      detail: 'Schedule format pending',
      isIndeterminate: true,
    };
  }

  const isWithin =
    closeMin > openMin
      ? local.minutesSinceMidnight >= openMin && local.minutesSinceMidnight < closeMin
      : local.minutesSinceMidnight >= openMin || local.minutesSinceMidnight < closeMin;

  if (isWithin) {
    return {
      isOpen: true,
      label: 'Open now',
      detail: `Closes at ${formatReadableTime(todayEntry.closeTime)}`,
      isIndeterminate: false,
    };
  }

  if (local.minutesSinceMidnight < openMin) {
    return {
      isOpen: false,
      label: 'Closed',
      detail: `Opens ${formatReadableTime(todayEntry.openTime)}`,
      isIndeterminate: false,
    };
  }

  return {
    isOpen: false,
    label: 'Closed',
    detail: `Closed at ${formatReadableTime(todayEntry.closeTime)}`,
    isIndeterminate: false,
  };
}
