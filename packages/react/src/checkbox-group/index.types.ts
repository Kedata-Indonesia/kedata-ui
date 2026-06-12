import type { ColorPalette } from '@kedataindo/slots';
import type { ReactNode } from 'react';

export type CheckboxGroupOption = {
  value: string;
  label: ReactNode;
  disabled?: boolean;
};

export type CheckboxGroupClassNames = {
  root?: string;
  item?: string;
};

export type CheckboxGroupProps = {
  value?: string[];
  defaultValue?: string[];
  onChange?: (value: string[]) => void;
  options?: CheckboxGroupOption[];
  colorPalette?: ColorPalette;
  name?: string;
  className?: string;
  classNames?: CheckboxGroupClassNames;
  'data-testid'?: string;
};
