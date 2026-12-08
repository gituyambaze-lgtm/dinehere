import { useState } from 'react';
import { Icon } from '@/components/ui/Icon';
import { cn } from '@/lib/cn';
import type { LegalSection } from '@/types/domain';

export function PolicyTableOfContents({
  sections,
  activeSectionId,
}: {
  sections: LegalSection[];
  activeSectionId?: string;
}) {
  const [mobileExpanded, setMobileExpanded] = useState(false);

  return (
    <nav aria-label="Policy table of contents" className="rounded-card border border-border bg-surface p-4">
      <div className="flex items-center justify-between lg:hidden">
        <span className="font-heading text-sm font-bold text-ink">On this page</span>
        <button
          type="button"
          onClick={() => setMobileExpanded((v) => !v)}
          aria-expanded={mobileExpanded}
          className="inline-flex min-h-[36px] items-center gap-1 rounded-control px-2 text-xs font-semibold text-ink hover:bg-surface-muted"
        >
          <span>{mobileExpanded ? 'Hide' : 'Show sections'}</span>
          <Icon
            name="chevronDown"
            size="sm"
            className={mobileExpanded ? 'rotate-180 transition-transform' : 'transition-transform'}
          />
        </button>
      </div>

      <h2 className="hidden font-heading text-sm font-bold text-ink lg:block">On this page</h2>

      <ol
        className={cn(
          'mt-3 space-y-1 text-sm',
          mobileExpanded ? 'block' : 'hidden lg:block',
        )}
      >
        {sections.map((section) => {
          const isActive = activeSectionId === section.id;
          return (
            <li key={section.id}>
              <a
                href={`#${section.id}`}
                onClick={() => setMobileExpanded(false)}
                className={cn(
                  'block rounded-control px-3 py-2 text-xs transition-colors',
                  isActive
                    ? 'bg-primary font-semibold text-primary-ink'
                    : 'text-ink-muted hover:bg-surface-muted hover:text-ink',
                )}
              >
                {section.number}. {section.title}
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
