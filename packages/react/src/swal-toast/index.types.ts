import type { SwalToastClassNames } from '@kedataindo/slots';

export type SwalToastOptions = {
  title?: string;
  position?:
    | 'top'
    | 'top-start'
    | 'top-end'
    | 'center'
    | 'center-start'
    | 'center-end'
    | 'bottom'
    | 'bottom-start'
    | 'bottom-end';
  timer?: number;
  className?: string;
  classNames?: SwalToastClassNames;
};

export type SwalToastProps = {
  trigger?: (open: () => void) => React.ReactNode;
} & SwalToastOptions;
