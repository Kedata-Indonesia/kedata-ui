import type { TagClassNames, TagVariant, ColorPalette } from '@kedataindo/slots';
import type { ComponentType, MouseEvent, ReactNode, SVGProps } from 'react';

export type TagProps = {
  children?: ReactNode;
  variant?: TagVariant;
  colorPalette?: ColorPalette;
  closable?: boolean;
  closeIcon?: ComponentType<SVGProps<SVGSVGElement>>;
  onClose?: (event: MouseEvent<HTMLButtonElement>) => void;
  className?: string;
  classNames?: TagClassNames;
  'data-testid'?: string;
};
