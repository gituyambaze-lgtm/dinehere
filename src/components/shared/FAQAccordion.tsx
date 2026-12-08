import { useState } from 'react';
import { Icon } from '@/components/ui/Icon';
import { cn } from '@/lib/cn';

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export function FAQAccordion({
  items,
  className,
}: {
  items: FAQItem[];
  className?: string;
}) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  return (
    <div className={cn('divide-y divide-border rounded-card border border-border bg-surface', className)}>
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div key={item.id}>
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`faq-panel-${item.id}`}
                onClick={() => setOpenId(isOpen ? null : item.id)}
                className="flex min-h-[52px] w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-ink hover:bg-surface-elevated sm:text-base"
              >
                <span>{item.question}</span>
                <Icon
                  name="chevronDown"
                  size="md"
                  className={cn(
                    'text-ink-muted transition-transform duration-fast',
                    isOpen && 'rotate-180 text-brand-orange',
                  )}
                />
              </button>
            </h3>
            <div
              id={`faq-panel-${item.id}`}
              hidden={!isOpen}
              className="px-5 pb-5 text-sm leading-relaxed text-ink-muted"
            >
              {item.answer}
            </div>
          </div>
        );
      })}
    </div>
  );
}
