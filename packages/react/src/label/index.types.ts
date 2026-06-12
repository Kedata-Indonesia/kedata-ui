import type { LabelClassNames } from '@kedataindo/slots';
import type { ReactNode } from 'react';

export type LabelProps = {
  children?: ReactNode;
  htmlFor?: string;
  required?: boolean;
  disabled?: boolean;
  className?: string;
  classNames?: LabelClassNames;
  'data-testid'?: string;
};
