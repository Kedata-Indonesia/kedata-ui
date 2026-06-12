import { useMemo, useState } from 'react';
import { checkboxSlots } from '@kedataindo/slots';
import { tw } from '../tw-merge';
import { useColorPalette } from '../use-color-palette';
import { KiCheckSolid } from '@kedataindo/react-icons';
import type { CheckboxProps } from './index.types';

export function useCheckbox(props: CheckboxProps) {
  const colorPaletteClass = useColorPalette(props.colorPalette);
  const [internalChecked, setInternalChecked] = useState(
    props.defaultChecked ?? false,
  );
  const isControlled = props.checked !== undefined;
  const checked = isControlled ? props.checked : internalChecked;

  const slots = useMemo(() => checkboxSlots({ withParts: true }), []);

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
    'data-invalid': props.invalid,
    'data-testid': props['data-testid'],
  });

  const getControlProps = () => ({
    className: tw(slots.control(), props.classNames?.control),
    'data-checked': checked,
  });

  const getHiddenInputProps = () => ({
    className: tw(slots.hiddenInput(), props.classNames?.hiddenInput),
    type: 'checkbox',
    checked,
    onChange: handleChange,
    disabled: props.disabled,
    name: props.name,
    value: props.value,
  });

  const getIndicatorProps = () => ({
    className: tw(slots.indicator(), props.classNames?.indicator),
    'data-checked': checked,
    'aria-hidden': true,
  });

  const getLabelProps = () => ({
    className: tw(slots.label(), props.classNames?.label),
  });

  return {
    children: props.children,
    checked,
    CheckIcon: KiCheckSolid,
    getRootProps,
    getControlProps,
    getHiddenInputProps,
    getIndicatorProps,
    getLabelProps,
  };
}
