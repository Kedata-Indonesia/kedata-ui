import { useMemo, useState } from 'react';
import { tw } from '../tw-merge';
import { useColorPalette } from '../use-color-palette';
import { Checkbox } from '../checkbox';
import type { CheckboxGroupProps } from './index.types';

export function useCheckboxGroup(props: CheckboxGroupProps) {
  const colorPaletteClass = useColorPalette(props.colorPalette);
  const [internalValue, setInternalValue] = useState(props.defaultValue ?? []);
  const isControlled = props.value !== undefined;
  const value = isControlled ? props.value ?? [] : internalValue;

  const getRootProps = () => ({
    className: tw('flex flex-col gap-2', colorPaletteClass, props.classNames?.root, props.className),
    role: 'group',
    'data-testid': props['data-testid'],
  });

  const getItemProps = () => ({
    className: tw(props.classNames?.item),
  });

  const toggleValue = (optionValue: string) => {
    const newValue = value.includes(optionValue)
      ? value.filter((v) => v !== optionValue)
      : [...value, optionValue];
    if (!isControlled) setInternalValue(newValue);
    props.onChange?.(newValue);
  };

  return {
    options: props.options,
    value,
    name: props.name,
    colorPalette: props.colorPalette,
    toggleValue,
    getRootProps,
    getItemProps,
  };
}
