import { useMemo } from 'react';
import { badgeSlots } from '@kedataindo/slots';
import { tw } from '../tw-merge';
import { useColorPalette } from '../use-color-palette';
import type { BadgeProps } from './index.types';

export function useBadge(props: BadgeProps) {
  const colorPaletteClass = useColorPalette(props.colorPalette);

  const slots = useMemo(
    () =>
      badgeSlots({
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

  return {
    children: props.children,
    getRootProps,
  };
}
