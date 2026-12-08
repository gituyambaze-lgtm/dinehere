import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';

export interface PaginationProps {
  page: number;
  totalPages: number;
  onPageChange: (nextPage: number) => void;
}

export function Pagination({ page, totalPages, onPageChange }: PaginationProps) {
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, idx) => idx + 1);

  return (
    <nav aria-label="Pagination" className="flex flex-wrap items-center justify-center gap-2 pt-4">
      <Button
        variant="secondary"
        size="sm"
        disabled={page <= 1}
        onClick={() => onPageChange(page - 1)}
        aria-label="Previous page"
      >
        <Icon name="chevronLeft" size="sm" />
        <span className="hidden sm:inline">Previous</span>
      </Button>

      {pages.map((num) => (
        <Button
          key={num}
          variant={num === page ? 'primary' : 'secondary'}
          size="sm"
          onClick={() => onPageChange(num)}
          aria-current={num === page ? 'page' : undefined}
          className="min-w-[36px] tabular-nums"
        >
          {num}
        </Button>
      ))}

      <Button
        variant="secondary"
        size="sm"
        disabled={page >= totalPages}
        onClick={() => onPageChange(page + 1)}
        aria-label="Next page"
      >
        <span className="hidden sm:inline">Next</span>
        <Icon name="chevronRight" size="sm" />
      </Button>
    </nav>
  );
}
