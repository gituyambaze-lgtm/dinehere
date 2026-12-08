import React from 'react';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { cn } from '@/lib/cn';

export interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit?: () => void;
  placeholder?: string;
  locationSlot?: React.ReactNode;
  submitLabel?: string;
  className?: string;
}

export function SearchBar({
  value,
  onChange,
  onSubmit,
  placeholder = 'Search restaurants, dishes, or cuisines',
  locationSlot,
  submitLabel = 'Search',
  className,
}: SearchBarProps) {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit?.();
  };

  return (
    <form
      onSubmit={handleSubmit}
      role="search"
      aria-label="Search restaurants and menus"
      className={cn(
        'flex flex-col gap-2 rounded-card border border-border-strong bg-surface p-2 shadow-sm sm:flex-row sm:items-center',
        className,
      )}
    >
      <div className="relative flex flex-1 items-center">
        <Icon name="search" size="md" className="pointer-events-none absolute left-3 text-ink-muted" />
        <input
          type="search"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          aria-label={placeholder}
          className="min-h-[44px] w-full rounded-control bg-transparent pl-10 pr-8 text-sm text-ink placeholder:text-ink-muted focus:outline-none"
        />
        {value && (
          <button
            type="button"
            onClick={() => onChange('')}
            aria-label="Clear search query"
            className="absolute right-2 inline-flex h-7 w-7 items-center justify-center rounded-full text-ink-muted hover:bg-surface-muted hover:text-ink"
          >
            <Icon name="close" size="xs" />
          </button>
        )}
      </div>

      {locationSlot && (
        <div className="border-t border-border pt-2 sm:border-l sm:border-t-0 sm:pl-2 sm:pt-0">
          {locationSlot}
        </div>
      )}

      <Button type="submit" variant="primary" className="sm:shrink-0">
        {submitLabel}
      </Button>
    </form>
  );
}
