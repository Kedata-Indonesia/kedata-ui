import type { ColorPickerClassNames } from '@kedataindo/slots';

export type ColorPickerProps = {
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  colors?: string[];
  disabled?: boolean;
  className?: string;
  classNames?: ColorPickerClassNames;
  'data-testid'?: string;
};
