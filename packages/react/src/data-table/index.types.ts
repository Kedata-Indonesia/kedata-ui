import type { DataTableClassNames } from '@kedataindo/slots';
import type { ReactNode } from 'react';

export type DataTableColumn<T> = {
  key: string;
  header: ReactNode;
  cell: (row: T) => ReactNode;
};

export type DataTableProps<T> = {
  data: T[];
  columns: DataTableColumn<T>[];
  getRowKey?: (row: T, index: number) => string | number;
  className?: string;
  classNames?: DataTableClassNames;
  'data-testid'?: string;
};
