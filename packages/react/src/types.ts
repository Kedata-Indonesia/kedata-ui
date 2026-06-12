import type { ColorPalette } from '@kedataindo/slots';

export type CommonProps = {
  className?: string;
};

export type WithColorPalette = {
  colorPalette?: ColorPalette;
};

export type TestableProps = {
  'data-testid'?: string;
};

export type WithFieldProps = {
  name?: string;
  disabled?: boolean;
  invalid?: boolean;
  readOnly?: boolean;
};
