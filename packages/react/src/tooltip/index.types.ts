import type { TooltipClassNames } from '@kedataindo/slots';
import type { ReactNode } from 'react';

export type TooltipProps = {
  trigger: ReactNode;
  content?: ReactNode;
  className?: string;
  classNames?: TooltipClassNames;
  'data-testid'?: string;
};
