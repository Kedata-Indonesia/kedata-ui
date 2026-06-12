import type { RadioClassNames, ColorPalette } from '@kedataindo/slots';
import type { ChangeEvent, ReactNode } from 'react';

export type RadioProps = {
  checked?: boolean;
  defaultChecked?: boolean;
  onChange?: (checked: boolean, event: ChangeEvent<HTMLInputElement>) => void;
  disabled?: boolean;
  invalid?: boolean;
  name?: string;
  value?: string;
  colorPalette?: ColorPalette;
  children?: ReactNode;
  className?: string;
  classNames?: RadioClassNames;
  'data-testid'?: string;
};
