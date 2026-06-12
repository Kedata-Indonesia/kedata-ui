import { createElement, useMemo, useState } from 'react';
import { textInputSlots } from '@kedataindo/slots';
import { tw } from '../tw-merge';
import type { TextInputProps } from './index.types';

export function useTextInput(props: TextInputProps) {
  const [internalValue, setInternalValue] = useState(
    props.defaultValue ?? '',
  );
  const isControlled = props.value !== undefined;
  const value = isControlled ? props.value : internalValue;

  const slots = useMemo(() => textInputSlots({ withParts: true }), []);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = event.target.value;
    if (!isControlled) {
      setInternalValue(newValue);
    }
    props.onChange?.(newValue, event);
  };

  const getRootProps = () => ({
    className: tw(slots.root(), props.classNames?.root, props.className),
    'data-invalid': props.invalid,
    'data-disabled': props.disabled,
    'data-has-start-addon': props.startAddon ? true : undefined,
    'data-has-end-addon': props.endAddon ? true : undefined,
    'data-testid': props['data-testid'],
  });

  const getInputWrapperProps = () => ({
    className: tw(slots.inputWrapper(), props.classNames?.inputWrapper),
  });

  const getInputProps = () => ({
    className: tw(slots.input(), props.classNames?.input),
    value,
    onChange: handleChange,
    onBlur: props.onBlur,
    onFocus: props.onFocus,
    placeholder: props.placeholder,
    disabled: props.disabled,
    readOnly: props.readOnly,
    name: props.name,
    type: props.type ?? 'text',
    'data-filled': value ? true : undefined,
  });

  const getStartIconProps = () => ({
    className: tw(slots.startIcon(), props.classNames?.startIcon),
    'aria-hidden': true,
  });

  const getEndIconProps = () => ({
    className: tw(slots.endIcon(), props.classNames?.endIcon),
    'aria-hidden': true,
  });

  const getStartAddonProps = () => ({
    className: tw(slots.startAddon(), props.classNames?.startAddon),
  });

  const getEndAddonProps = () => ({
    className: tw(slots.endAddon(), props.classNames?.endAddon),
  });

  return {
    value,
    startIcon: props.startIcon,
    endIcon: props.endIcon,
    startAddon: props.startAddon,
    endAddon: props.endAddon,
    getRootProps,
    getInputWrapperProps,
    getInputProps,
    getStartIconProps,
    getEndIconProps,
    getStartAddonProps,
    getEndAddonProps,
  };
}
