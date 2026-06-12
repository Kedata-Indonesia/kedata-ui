import { useMemo, useState } from 'react';
import { selectInputSlots } from '@kedataindo/slots';
import { tw } from '../tw-merge';
import type { SelectInputProps } from './index.types';

export function useSelectInput(props: SelectInputProps) {
  const [internalValue, setInternalValue] = useState(props.defaultValue ?? '');
  const isControlled = props.value !== undefined;
  const value = isControlled ? props.value : internalValue;

  const slots = useMemo(() => selectInputSlots({ withParts: true }), []);

  const handleChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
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

  const getSelectProps = () => ({
    className: tw('w-full bg-transparent focus:outline-none', props.classNames?.value),
    value,
    onChange: handleChange,
    disabled: props.disabled,
    name: props.name,
  });

  const getIndicatorProps = () => ({
    className: tw(slots.indicator(), props.classNames?.indicator),
    'aria-hidden': true,
  });

  return {
    options: props.options,
    placeholder: props.placeholder,
    getRootProps,
    getInputWrapperProps,
    getSelectProps,
    getIndicatorProps,
  };
}
