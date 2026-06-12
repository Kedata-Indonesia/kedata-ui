import { useMemo, useState, useRef, useCallback } from 'react';
import { pinInputSlots } from '@kedataindo/slots';
import { tw } from '../tw-merge';
import type { PinInputProps } from './index.types';

export function usePinInput(props: PinInputProps) {
  const length = props.length ?? 4;
  const [internalValue, setInternalValue] = useState(
    (props.defaultValue ?? '').padEnd(length, '').slice(0, length),
  );
  const isControlled = props.value !== undefined;
  const value = isControlled
    ? (props.value ?? '').padEnd(length, '').slice(0, length)
    : internalValue;
  const inputRefs = useRef<HTMLInputElement[]>([]);

  const slots = useMemo(() => pinInputSlots({ withParts: true }), []);

  const updateValue = useCallback(
    (newValue: string) => {
      const trimmed = newValue.slice(0, length);
      if (!isControlled) setInternalValue(trimmed);
      props.onChange?.(trimmed);
      if (trimmed.length === length) props.onComplete?.(trimmed);
    },
    [isControlled, length, props],
  );

  const handleChange = (index: number, char: string) => {
    const chars = value.split('');
    chars[index] = char.slice(-1);
    const newValue = chars.join('');
    updateValue(newValue);
    if (char && index < length - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Backspace' && !value[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const getRootProps = () => ({
    className: tw(slots.root(), props.classNames?.root, props.className),
    'data-invalid': props.invalid,
    'data-disabled': props.disabled,
    'data-testid': props['data-testid'],
  });

  const getInputProps = (index: number) => ({
    className: tw(slots.input(), props.classNames?.input),
    value: value[index] ?? '',
    maxLength: 1,
    disabled: props.disabled,
    inputMode: 'numeric' as const,
    autoComplete: 'one-time-code',
    ref: (el: HTMLInputElement | null) => {
      if (el) inputRefs.current[index] = el;
    },
    onChange: (event: React.ChangeEvent<HTMLInputElement>) =>
      handleChange(index, event.target.value),
    onKeyDown: (event: React.KeyboardEvent<HTMLInputElement>) =>
      handleKeyDown(index, event),
  });

  return {
    length,
    getRootProps,
    getInputProps,
  };
}
