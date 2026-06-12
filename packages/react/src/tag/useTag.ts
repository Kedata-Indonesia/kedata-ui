import { useMemo } from 'react';
import { tagSlots } from '@kedataindo/slots';
import { tw } from '../tw-merge';
import { useColorPalette } from '../use-color-palette';
import type { TagProps } from './index.types';

export function useTag(props: TagProps) {
  const colorPaletteClass = useColorPalette(props.colorPalette);

  const slots = useMemo(
    () =>
      tagSlots({
        variant: props.variant,
        withParts: true,
      }),
    [props.variant],
  );

  const getRootProps = () => ({
    className: tw(
      slots.root(),
      colorPaletteClass,
      props.classNames?.root,
      props.className,
    ),
    'data-variant': props.variant,
    'data-color-palette': props.colorPalette,
    'data-testid': props['data-testid'],
  });

  const getCloseIconProps = () => ({
    className: tw(slots.closeIcon(), props.classNames?.closeIcon),
    'aria-hidden': true,
  });

  return {
    children: props.children,
    closable: props.closable,
    closeIcon: props.closeIcon,
    onClose: props.onClose,
    getRootProps,
    getCloseIconProps,
  };
}
