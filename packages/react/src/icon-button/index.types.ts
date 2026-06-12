import type {
  IconButtonClassNames,
  ButtonSize,
  ButtonVariant,
  ColorPalette,
} from '@kedataindo/slots';
import type { ComponentType, MouseEvent, SVGProps } from 'react';

export type IconButtonProps = {
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  variant?: ButtonVariant;
  size?: ButtonSize;
  colorPalette?: ColorPalette;
  disabled?: boolean;
  loading?: boolean;
  type?: 'button' | 'submit' | 'reset';
  className?: string;
  classNames?: IconButtonClassNames;
  onClick?: (event: MouseEvent<HTMLButtonElement>) => void;
  'data-testid'?: string;
};
