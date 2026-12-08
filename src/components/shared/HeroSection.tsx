import React from 'react';
import { cn } from '@/lib/cn';

export interface HeroSectionProps {
  eyebrow?: string;
  title: React.ReactNode;
  subtitle?: string;
  description: string;
  actions?: React.ReactNode;
  highlights?: string[];
  media: React.ReactNode;
  className?: string;
}

export function HeroSection({
  eyebrow,
  title,
  subtitle,
  description,
  actions,
  highlights,
  media,
  className,
}: HeroSectionProps) {
  return (
    <section
      className={cn(
        'relative overflow-hidden border-b border-border bg-surface py-10 sm:py-14 lg:py-16',
        className,
      )}
    >
      <div className="mx-auto grid max-w-content grid-cols-1 items-center gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        <div className="space-y-5 lg:col-span-6">
          {eyebrow && (
            <div className="inline-flex items-center gap-2 rounded-compact border border-border bg-surface-elevated px-3 py-1 text-xs font-semibold text-ink">
              <span className="h-2 w-2 rounded-full bg-brand-orange" aria-hidden="true" />
              <span>{eyebrow}</span>
            </div>
          )}

          <div className="space-y-2">
            <h1 className="dh-display">{title}</h1>
            {subtitle && (
              <p className="border-l-4 border-brand-orange pl-3 font-heading text-lg font-bold text-ink sm:text-xl">
                {subtitle}
              </p>
            )}
          </div>

          <p className="max-w-xl text-base text-ink-muted sm:text-lg">{description}</p>

          {actions && <div className="flex flex-wrap items-center gap-3 pt-1">{actions}</div>}

          {highlights && highlights.length > 0 && (
            <ul className="flex flex-wrap gap-x-5 gap-y-2 pt-2 text-sm text-ink-muted">
              {highlights.map((item) => (
                <li key={item} className="inline-flex items-center gap-1.5">
                  <span
                    className="inline-block h-1.5 w-1.5 rounded-full bg-brand-orange"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="lg:col-span-6">{media}</div>
      </div>
    </section>
  );
}
