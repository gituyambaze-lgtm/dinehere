import React from 'react';
import { cn } from '@/lib/cn';

export interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  action?: React.ReactNode;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  action,
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        'flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between',
        align === 'center' && 'sm:flex-col sm:items-center text-center',
        className,
      )}
    >
      <div className={cn('space-y-2', align === 'center' ? 'max-w-2xl mx-auto' : 'max-w-2xl')}>
        {eyebrow && (
          <p className="inline-flex items-center gap-1.5 rounded-compact border border-border bg-surface-elevated px-2.5 py-1 text-xs font-semibold uppercase tracking-wide text-ink">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-orange" aria-hidden="true" />
            <span>{eyebrow}</span>
          </p>
        )}
        <h2 className="dh-h2">{title}</h2>
        {description && <p className="text-base text-ink-muted">{description}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
