import { useMemo, useState } from 'react';
import { textareaInputSlots } from '@kedataindo/slots';
import { tw } from '../tw-merge';
import type { TextareaInputProps } from './index.types';

export function useTextareaInput(props: TextareaInputProps) {
  const [internalValue, setInternalValue] = useState(props.defaultValue ?? '');
  const isControlled = props.value !== undefined;
  const value = isControlled ? props.value : internalValue;

  const slots = useMemo(() => textareaInputSlots({ withParts: true }), []);

  const handleChange = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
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
    rows: props.rows ?? 3,
    'data-filled': value ? true : undefined,
  });

  return {
    getRootProps,
    getInputProps,
  };
}
