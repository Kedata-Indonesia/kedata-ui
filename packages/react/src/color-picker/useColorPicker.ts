import { useMemo, useState } from 'react';
import { colorPickerSlots } from '@kedataindo/slots';
import { tw } from '../tw-merge';
import type { ColorPickerProps } from './index.types';

const DEFAULT_COLORS = [
  '#EF4444',
  '#F97316',
  '#F59E0B',
  '#84CC16',
  '#22C55E',
  '#10B981',
  '#06B6D4',
  '#0EA5E9',
  '#3B82F6',
  '#6366F1',
  '#8B5CF6',
  '#A855F7',
  '#D946EF',
  '#EC4899',
  '#F43F5E',
  '#64748B',
];

export function useColorPicker(props: ColorPickerProps) {
  const [internalValue, setInternalValue] = useState(
    props.defaultValue ?? DEFAULT_COLORS[0],
  );
  const isControlled = props.value !== undefined;
  const value = isControlled ? props.value : internalValue;
  const colors = props.colors ?? DEFAULT_COLORS;

  const slots = useMemo(() => colorPickerSlots({ withParts: true }), []);

  const selectColor = (color: string) => {
    if (!isControlled) setInternalValue(color);
    props.onChange?.(color);
  };

  const getRootProps = () => ({
    className: tw(slots.root(), props.classNames?.root, props.className),
    'data-testid': props['data-testid'],
  });

  const getSwatchGroupProps = () => ({
    className: tw(slots.swatchGroup(), props.classNames?.swatchGroup),
  });

  const getSwatchTriggerProps = (color: string) => ({
    className: tw(
      slots.swatchTrigger(),
      color === value && 'ring-2 ring-dark-900',
      props.classNames?.swatchTrigger,
    ),
    style: { '--color': color } as React.CSSProperties,
    onClick: () => selectColor(color),
    'aria-label': `Select color ${color}`,
    'aria-pressed': color === value,
    disabled: props.disabled,
  });

  return {
    colors,
    value,
    getRootProps,
    getSwatchGroupProps,
    getSwatchTriggerProps,
  };
}
