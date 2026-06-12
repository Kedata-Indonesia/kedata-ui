import { useMemo } from 'react';
import { iconButtonSlots } from '@kedataindo/slots';
import { tw } from '../tw-merge';
import { useColorPalette } from '../use-color-palette';
import type { IconButtonProps } from './index.types';

export function useIconButton(props: IconButtonProps) {
  const colorPaletteClass = useColorPalette(props.colorPalette);

  const slots = useMemo(
    () =>
      iconButtonSlots({
        variant: props.variant,
        size: props.size,
        withParts: true,
      }),
    [props.variant, props.size],
  );

  const isDisabled = props.disabled || props.loading;

  const getRootProps = () => ({
    className: tw(
      slots.root(),
      colorPaletteClass,
      props.classNames?.root,
      props.className,
    ),
    type: props.type ?? 'button',
    disabled: isDisabled,
    'data-variant': props.variant,
    'data-size': props.size,
    'data-color-palette': props.colorPalette,
    'data-disabled': props.disabled,
    'data-loading': props.loading,
    'aria-disabled': isDisabled,
    'aria-busy': props.loading,
    'data-testid': props['data-testid'],
    onClick: props.onClick,
  });

  const getIconProps = () => ({
    className: tw(slots.icon(), props.classNames?.icon),
    'aria-hidden': true,
  });

  return {
    icon: props.icon,
    getRootProps,
    getIconProps,
  };
}
