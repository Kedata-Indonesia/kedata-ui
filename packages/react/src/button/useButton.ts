import { useMemo } from 'react';
import { buttonSlots } from '@kedataindo/slots';
import { tw } from '../tw-merge';
import { useColorPalette } from '../use-color-palette';
import type { ButtonProps } from './index.types';

export function useButton(props: ButtonProps) {
  const colorPaletteClass = useColorPalette(props.colorPalette);

  const slots = useMemo(
    () =>
      buttonSlots({
        variant: props.variant,
        size: props.size,
        withParts: true,
        darkable: true,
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

  const getStartIconProps = () => ({
    className: tw(slots.startIcon(), props.classNames?.startIcon),
    'aria-hidden': true,
  });

  const getEndIconProps = () => ({
    className: tw(slots.endIcon(), props.classNames?.endIcon),
    'aria-hidden': true,
  });

  const getLoadingIconProps = () => ({
    className: tw(slots.loadingIcon(), props.classNames?.loadingIcon),
    'aria-hidden': true,
  });

  return {
    children: props.children,
    startIcon: props.startIcon,
    endIcon: props.endIcon,
    loading: props.loading,
    getRootProps,
    getStartIconProps,
    getEndIconProps,
    getLoadingIconProps,
  };
}
