import type { ErrorMessageClassNames } from '@kedataindo/slots';
import type { ReactNode } from 'react';

export type ErrorMessageProps = {
  children?: ReactNode;
  className?: string;
  classNames?: ErrorMessageClassNames;
  'data-testid'?: string;
};
