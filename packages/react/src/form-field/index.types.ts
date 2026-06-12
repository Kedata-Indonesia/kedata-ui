import type { FormFieldClassNames } from '@kedataindo/slots';
import type { ReactNode } from 'react';

export type FormFieldProps = {
  children?: ReactNode;
  invalid?: boolean;
  disabled?: boolean;
  required?: boolean;
  className?: string;
  classNames?: FormFieldClassNames;
  'data-testid'?: string;
};
