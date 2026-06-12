import { useMemo, useState } from 'react';
import { switchSlots } from '@kedataindo/slots';
import { tw } from '../tw-merge';
import { useColorPalette } from '../use-color-palette';
import type { SwitchProps } from './index.types';

export function useSwitch(props: SwitchProps) {
  const colorPaletteClass = useColorPalette(props.colorPalette);
  const [internalChecked, setInternalChecked] = useState(
    props.defaultChecked ?? false,
  );
  const isControlled = props.checked !== undefined;
  const checked = isControlled ? props.checked : internalChecked;

  const slots = useMemo(() => switchSlots({ withParts: true }), []);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const newChecked = event.target.checked;
    if (!isControlled) setInternalChecked(newChecked);
    props.onChange?.(newChecked, event);
  };

  const getRootProps = () => ({
    className: tw(
      slots.root(),
      colorPaletteClass,
      props.classNames?.root,
      props.className,
    ),
    'data-checked': checked,
    'data-disabled': props.disabled,
    'data-testid': props['data-testid'],
  });

  const getControlProps = () => ({
    className: tw(slots.control(), props.classNames?.control),
    'data-checked': checked,
    'data-disabled': props.disabled,
  });

  const getHiddenInputProps = () => ({
    className: tw(slots.hiddenInput(), props.classNames?.hiddenInput),
    type: 'checkbox',
    role: 'switch',
    checked,
    onChange: handleChange,
    disabled: props.disabled,
    name: props.name,
    value: props.value,
  });

  const getThumbProps = () => ({
    className: tw(slots.thumb(), props.classNames?.thumb),
    'data-checked': checked,
    'aria-hidden': true,
  });

  const getLabelProps = () => ({
    className: tw(slots.label(), props.classNames?.label),
  });

  return {
    children: props.children,
    checked,
    getRootProps,
    getControlProps,
    getHiddenInputProps,
    getThumbProps,
    getLabelProps,
  };
}
