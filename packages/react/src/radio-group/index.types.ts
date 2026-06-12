import type { RadioGroupClassNames, ColorPalette } from '@kedataindo/slots';
import type { ReactNode } from 'react';

export type RadioGroupOption = {
  value: string;
  label: ReactNode;
  disabled?: boolean;
};

export type RadioGroupProps = {
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  options?: RadioGroupOption[];
  colorPalette?: ColorPalette;
  name?: string;
  className?: string;
  classNames?: RadioGroupClassNames;
  'data-testid'?: string;
};
