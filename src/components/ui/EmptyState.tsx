import React from 'react';
import { Icon } from '@/components/ui/Icon';
import type { SemanticIconName } from '@/design-system/icons/registry';
import { cn } from '@/lib/cn';

export interface EmptyStateProps {
  icon?: SemanticIconName;
  title: string;
  description: string;
  action?: React.ReactNode;
  className?: string;
}

export function EmptyState({
  icon = 'search',
  title,
  description,
  action,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center rounded-card border border-border bg-surface-elevated px-6 py-12 text-center',
        className,
      )}
    >
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-border bg-surface">
        <Icon name={icon} size="lg" className="text-ink" />
      </div>
      <h3 className="dh-h4 mb-2">{title}</h3>
      <p className="max-w-md text-sm text-ink-muted">{description}</p>
      {action && <div className="mt-6 flex flex-wrap justify-center gap-3">{action}</div>}
    </div>
  );
}
