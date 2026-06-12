import type { SwalConfirmationClassNames } from '@kedataindo/slots';

export type SwalConfirmationOptions = {
  title?: string;
  text?: string;
  confirmButtonText?: string;
  cancelButtonText?: string;
  className?: string;
  classNames?: SwalConfirmationClassNames;
};

export type SwalConfirmationProps = {
  trigger?: (open: () => Promise<boolean | undefined>) => React.ReactNode;
  onConfirm?: () => void;
  onCancel?: () => void;
} & SwalConfirmationOptions;
