import type { ColorInputClassNames } from '@kedataindo/slots';
import type { ChangeEvent } from 'react';

export type ColorInputProps = {
  value?: string;
  defaultValue?: string;
  onChange?: (value: string, event: ChangeEvent<HTMLInputElement>) => void;
  disabled?: boolean;
  invalid?: boolean;
  name?: string;
  className?: string;
  classNames?: ColorInputClassNames;
  'data-testid'?: string;
};
