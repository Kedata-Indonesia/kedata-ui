import type { SelectPickerClassNames } from '@kedataindo/slots';
import type { ChangeEvent, ReactNode } from 'react';

export type SelectPickerOption = {
  value: string;
  label: ReactNode;
  disabled?: boolean;
};

export type SelectPickerProps = {
  value?: string[];
  defaultValue?: string[];
  onChange?: (value: string[], event: ChangeEvent<HTMLSelectElement>) => void;
  options?: SelectPickerOption[];
  placeholder?: string;
  disabled?: boolean;
  invalid?: boolean;
  name?: string;
  className?: string;
  classNames?: SelectPickerClassNames;
  'data-testid'?: string;
};
