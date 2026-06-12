import type {
  ButtonClassNames,
  ButtonSize,
  ButtonVariant,
  ColorPalette,
} from '@kedataindo/slots';
import type { ComponentType, MouseEvent, ReactNode, SVGProps } from 'react';

export type ButtonProps = {
  children?: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  colorPalette?: ColorPalette;
  disabled?: boolean;
  loading?: boolean;
  type?: 'button' | 'submit' | 'reset';
  startIcon?: ComponentType<SVGProps<SVGSVGElement>>;
  endIcon?: ComponentType<SVGProps<SVGSVGElement>>;
  className?: string;
  classNames?: ButtonClassNames;
  onClick?: (event: MouseEvent<HTMLButtonElement>) => void;
  'data-testid'?: string;
};
