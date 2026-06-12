import type { HelperTextClassNames } from '@kedataindo/slots';
import type { ReactNode } from 'react';

export type HelperTextProps = {
  children?: ReactNode;
  disabled?: boolean;
  className?: string;
  classNames?: HelperTextClassNames;
  'data-testid'?: string;
};
