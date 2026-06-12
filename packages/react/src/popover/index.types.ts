import type { PopoverClassNames } from '@kedataindo/slots';
import type { ReactNode } from 'react';

export type PopoverProps = {
  trigger: ReactNode;
  children?: ReactNode;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  className?: string;
  classNames?: PopoverClassNames;
  'data-testid'?: string;
};
