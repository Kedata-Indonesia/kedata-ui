import { useMemo } from 'react';
import { dialogContentSlots } from '@kedataindo/slots';
import { tw } from '../tw-merge';
import type { DialogContentProps } from './index.types';

export function useDialogContent(props: DialogContentProps) {
  const slots = useMemo(
    () =>
      dialogContentSlots({
        position: props.position,
        paddingless: props.paddingless,
        withParts: true,
      }),
    [props.position, props.paddingless],
  );

  const getRootProps = () => ({
    className: tw(slots.root(), props.classNames?.root, props.className),
    role: 'dialog',
    'aria-modal': true,
    'data-testid': props['data-testid'],
  });

  return {
    children: props.children,
    getRootProps,
  };
}
