import type { MenuClassNames, ColorPalette } from '@kedataindo/slots';
import type { MouseEvent, ReactNode } from 'react';

export type MenuItem = {
  id: string;
  label: ReactNode;
  disabled?: boolean;
  colorPalette?: ColorPalette;
  startIcon?: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  onClick?: () => void;
};

export type MenuProps = {
  trigger: ReactNode;
  items?: MenuItem[];
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  className?: string;
  classNames?: MenuClassNames;
  'data-testid'?: string;
};
