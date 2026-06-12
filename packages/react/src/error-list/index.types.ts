import type { ErrorListClassNames } from '@kedataindo/slots';
import type { ReactNode } from 'react';

export type ErrorListProps = {
  errors?: string[];
  children?: ReactNode;
  className?: string;
  classNames?: ErrorListClassNames;
  'data-testid'?: string;
};
