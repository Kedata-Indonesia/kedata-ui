import { useMemo, useState } from 'react';
import { selectPickerSlots } from '@kedataindo/slots';
import { tw } from '../tw-merge';
import type { SelectPickerProps } from './index.types';

export function useSelectPicker(props: SelectPickerProps) {
  const [internalValue, setInternalValue] = useState(props.defaultValue ?? []);
  const isControlled = props.value !== undefined;
  const currentValue = (isControlled ? props.value : internalValue) ?? [];
  const options = props.options ?? [];

  const slots = useMemo(() => selectPickerSlots({ withParts: true }), []);

  const handleChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const selected = Array.from(event.target.selectedOptions).map((o) => o.value);
    if (!isControlled) setInternalValue(selected);
    props.onChange?.(selected, event);
  };

  const getRootProps = () => ({
    className: tw('relative', slots.root(), props.classNames?.root, props.className),
    'data-testid': props['data-testid'],
  });

  const getSelectProps = () => ({
    className: tw(
      'w-full appearance-none rounded-lg border border-gray-300 bg-white py-2 pl-3 pr-10 focus:outline-none focus:border-palette-500',
      props.classNames?.SearchInput,
    ),
    value: currentValue,
    onChange: handleChange,
    disabled: props.disabled,
    name: props.name,
    multiple: true,
  });

  const getIconProps = () => ({
    className: tw('absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none size-4', props.classNames?.itemGroup),
    'aria-hidden': true,
  });

  const getItemProps = (optionValue: string) => ({
    className: tw(slots.item(), props.classNames?.item),
    value: optionValue,
  });

  const getItemTextProps = () => ({
    className: tw(slots.itemText(), props.classNames?.itemText),
  });

  return {
    options,
    getRootProps,
    getSelectProps,
    getIconProps,
    getItemProps,
    getItemTextProps,
  };
}
