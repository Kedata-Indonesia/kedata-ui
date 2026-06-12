import { useMemo, useState } from 'react';
import { radioGroupSlots } from '@kedataindo/slots';
import { tw } from '../tw-merge';
import { useColorPalette } from '../use-color-palette';
import { Radio } from '../radio';
import type { RadioGroupProps } from './index.types';

export function useRadioGroup(props: RadioGroupProps) {
  const colorPaletteClass = useColorPalette(props.colorPalette);
  const [internalValue, setInternalValue] = useState(props.defaultValue ?? '');
  const isControlled = props.value !== undefined;
  const value = isControlled ? props.value : internalValue;

  const slots = useMemo(() => radioGroupSlots({ withParts: true }), []);

  const selectValue = (optionValue: string) => {
    if (!isControlled) setInternalValue(optionValue);
    props.onChange?.(optionValue);
  };

  const getRootProps = () => ({
    className: tw(
      slots.root(),
      colorPaletteClass,
      props.classNames?.root,
      props.className,
    ),
    role: 'radiogroup',
    'data-testid': props['data-testid'],
  });

  return {
    options: props.options,
    value,
    name: props.name,
    colorPalette: props.colorPalette,
    selectValue,
    getRootProps,
  };
}
