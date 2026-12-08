import { Link } from 'react-router-dom';
import { Icon } from '@/components/ui/Icon';
import { cn } from '@/lib/cn';

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

export function Breadcrumbs({
  items,
  className,
}: {
  items: BreadcrumbItem[];
  className?: string;
}) {
  if (items.length === 0) return null;

  return (
    <nav aria-label="Breadcrumb" className={cn('py-3 text-sm', className)}>
      <ol className="flex flex-wrap items-center gap-1.5 text-ink-muted">
        <li>
          <Link
            to="/"
            className="inline-flex items-center gap-1 rounded-compact px-1.5 py-1 hover:bg-surface-muted hover:text-ink"
          >
            <Icon name="home" size="sm" />
            <span className="sr-only">Home</span>
          </Link>
        </li>
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={`${item.label}-${idx}`} className="inline-flex items-center gap-1.5">
              <Icon name="chevronRight" size="xs" className="text-ink-muted" />
              {item.to && !isLast ? (
                <Link
                  to={item.to}
                  className="rounded-compact px-1.5 py-1 hover:bg-surface-muted hover:text-ink"
                >
                  {item.label}
                </Link>
              ) : (
                <span
                  aria-current={isLast ? 'page' : undefined}
                  className="px-1.5 py-1 font-medium text-ink"
                >
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
