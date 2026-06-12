import type { BadgeClassNames, BadgeVariant, ColorPalette } from '@kedataindo/slots';
import type { ReactNode } from 'react';

export type BadgeProps = {
  children?: ReactNode;
  variant?: BadgeVariant;
  colorPalette?: ColorPalette;
  className?: string;
  classNames?: BadgeClassNames;
  'data-testid'?: string;
};
