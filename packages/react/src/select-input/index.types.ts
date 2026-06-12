import type { SelectFieldClassNames } from '@kedataindo/slots';
import type { ChangeEvent, ReactNode } from 'react';

export type SelectOption = {
  value: string;
  label: ReactNode;
  disabled?: boolean;
};

export type SelectInputProps = {
  value?: string;
  defaultValue?: string;
  onChange?: (value: string, event: ChangeEvent<HTMLSelectElement>) => void;
  options?: SelectOption[];
  placeholder?: string;
  disabled?: boolean;
  invalid?: boolean;
  name?: string;
  className?: string;
  classNames?: SelectFieldClassNames;
  'data-testid'?: string;
};
