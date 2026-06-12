import type {
  DialogBodyClassNames,
  DialogContentClassNames,
  DialogContentIds,
  DialogFooterClassNames,
  DialogHeaderClassNames,
  DialogPosition,
} from '@kedataindo/slots';
import type { MouseEvent, ReactNode } from 'react';

export type DialogProps = {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  children?: ReactNode;
  className?: string;
  classNames?: DialogContentClassNames;
  ids?: DialogContentIds;
  position?: DialogPosition;
  paddingless?: boolean;
  'data-testid'?: string;
};

export type DialogContentProps = {
  children?: ReactNode;
  className?: string;
  classNames?: DialogContentClassNames;
  position?: DialogPosition;
  paddingless?: boolean;
  'data-testid'?: string;
};

export type DialogHeaderProps = {
  children?: ReactNode;
  showCloseButton?: boolean;
  onClose?: () => void;
  className?: string;
  classNames?: DialogHeaderClassNames;
  'data-testid'?: string;
};

export type DialogBodyProps = {
  children?: ReactNode;
  className?: string;
  classNames?: DialogBodyClassNames;
  'data-testid'?: string;
};

export type DialogFooterProps = {
  children?: ReactNode;
  className?: string;
  classNames?: DialogFooterClassNames;
  'data-testid'?: string;
};

export type DialogContextValue = {
  onClose: () => void;
};

export type DialogOverlayProps = {
  onClick?: (event: MouseEvent<HTMLDivElement>) => void;
};
