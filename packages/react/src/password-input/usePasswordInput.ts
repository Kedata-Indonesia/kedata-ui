import { useMemo, useState } from 'react';
import { passwordInputSlots } from '@kedataindo/slots';
import { tw } from '../tw-merge';
import { KiEyeSolid, KiEyesOffSolid } from '@kedataindo/react-icons';
import type { PasswordInputProps } from './index.types';

export function usePasswordInput(props: PasswordInputProps) {
  const [visible, setVisible] = useState(false);
  const [internalValue, setInternalValue] = useState(props.defaultValue ?? '');
  const isControlled = props.value !== undefined;
  const value = isControlled ? props.value : internalValue;

  const slots = useMemo(() => passwordInputSlots({ withParts: true }), []);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = event.target.value;
    if (!isControlled) setInternalValue(newValue);
    props.onChange?.(newValue, event);
  };

  const toggleVisibility = () => setVisible((v) => !v);

  const getRootProps = () => ({
    className: tw(slots.root(), props.classNames?.root, props.className),
    'data-invalid': props.invalid,
    'data-disabled': props.disabled,
    'data-testid': props['data-testid'],
  });

  const getInputProps = () => ({
    className: tw(slots.input(), props.classNames?.input),
    type: visible ? 'text' : 'password',
    value,
    onChange: handleChange,
    onBlur: props.onBlur,
    placeholder: props.placeholder,
    disabled: props.disabled,
    name: props.name,
  });

  const getToggleProps = () => ({
    className: tw(slots.toggle(), props.classNames?.toggle),
    type: 'button',
    onClick: toggleVisibility,
    'aria-label': visible ? 'Hide password' : 'Show password',
    'aria-pressed': visible,
  });

  const VisibleIcon = props.visibleIcon ?? KiEyeSolid;
  const HiddenIcon = props.hiddenIcon ?? KiEyesOffSolid;

  return {
    visible,
    VisibleIcon,
    HiddenIcon,
    getRootProps,
    getInputProps,
    getToggleProps,
  };
}
