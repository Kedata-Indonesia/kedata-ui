import { useMemo } from 'react';
import { dialogHeaderSlots } from '@kedataindo/slots';
import { tw } from '../tw-merge';
import { KiCloseOutline } from '@kedataindo/react-icons';
import { useDialogContext } from './dialog-context';
import type { DialogHeaderProps } from './index.types';

export function useDialogHeader(props: DialogHeaderProps) {
  const slots = useMemo(() => dialogHeaderSlots({ withParts: true }), []);
  const { onClose: contextOnClose } = useDialogContext();

  const handleClose = () => {
    props.onClose?.();
    contextOnClose?.();
  };

  const getRootProps = () => ({
    className: tw(slots.root(), props.classNames?.root, props.className),
    'data-testid': props['data-testid'],
  });

  const getTitleProps = () => ({
    className: tw(slots.title(), props.classNames?.title),
  });

  const getCloseIconProps = () => ({
    className: tw(slots.closeIcon(), props.classNames?.closeIcon),
  });

  return {
    children: props.children,
    showCloseButton: props.showCloseButton,
    onClose: handleClose,
    CloseIcon: KiCloseOutline,
    getRootProps,
    getTitleProps,
    getCloseIconProps,
  };
}
