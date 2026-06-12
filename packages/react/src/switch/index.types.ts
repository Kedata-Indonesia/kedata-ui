import type { SwitchClassNames, ColorPalette } from '@kedataindo/slots';
import type { ChangeEvent, ReactNode } from 'react';

export type SwitchProps = {
  checked?: boolean;
  defaultChecked?: boolean;
  onChange?: (checked: boolean, event: ChangeEvent<HTMLInputElement>) => void;
  disabled?: boolean;
  name?: string;
  value?: string;
  colorPalette?: ColorPalette;
  children?: ReactNode;
  className?: string;
  classNames?: SwitchClassNames;
  'data-testid'?: string;
};
