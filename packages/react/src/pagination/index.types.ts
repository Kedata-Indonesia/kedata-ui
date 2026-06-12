import type { PaginationClassNames } from '@kedataindo/slots';

export type PaginationProps = {
  page?: number;
  totalPages?: number;
  onPageChange?: (page: number) => void;
  className?: string;
  classNames?: PaginationClassNames;
  'data-testid'?: string;
};
