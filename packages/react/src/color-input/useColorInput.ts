import { useMemo, useState } from 'react';
import { colorInputSlots } from '@kedataindo/slots';
import { tw } from '../tw-merge';
import type { ColorInputProps } from './index.types';

export function useColorInput(props: ColorInputProps) {
  const [internalValue, setInternalValue] = useState(
    props.defaultValue ?? '#000000',
  );
  const isControlled = props.value !== undefined;
  const value = isControlled ? props.value : internalValue;

  const slots = useMemo(() => colorInputSlots({ withParts: true }), []);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = event.target.value;
    if (!isControlled) setInternalValue(newValue);
    props.onChange?.(newValue, event);
  };

  const getRootProps = () => ({
    className: tw(slots.root(), props.classNames?.root, props.className),
    'data-invalid': props.invalid,
    'data-disabled': props.disabled,
    'data-testid': props['data-testid'],
  });

  const getInputWrapperProps = () => ({
    className: tw(slots.inputWrapper(), props.classNames?.inputWrapper),
  });

  const getIndicatorProps = () => ({
    className: tw(slots.indicator(), props.classNames?.indicator),
    style: { '--color-input-value': value } as React.CSSProperties,
  });

  const getValueProps = () => ({
    className: tw(slots.value(), props.classNames?.value),
    value,
    onChange: handleChange,
    disabled: props.disabled,
  });

  const getHiddenInputProps = () => ({
    className: tw(slots.hiddenInput(), props.classNames?.hiddenInput),
    type: 'color',
    value,
    onChange: handleChange,
    disabled: props.disabled,
    name: props.name,
  });

  return {
    value,
    getRootProps,
    getInputWrapperProps,
    getIndicatorProps,
    getValueProps,
    getHiddenInputProps,
  };
}
