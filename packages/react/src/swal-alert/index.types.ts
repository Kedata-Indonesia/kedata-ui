import type { SwalAlertClassNames } from '@kedataindo/slots';
import type { ComponentType, SVGProps } from 'react';

export type SwalAlertOptions = {
  title?: string;
  text?: string;
  icon?: ComponentType<SVGProps<SVGSVGElement>>;
  confirmButtonText?: string;
  className?: string;
  classNames?: SwalAlertClassNames;
};

export type SwalAlertProps = {
  trigger?: (open: () => void) => React.ReactNode;
} & SwalAlertOptions;
