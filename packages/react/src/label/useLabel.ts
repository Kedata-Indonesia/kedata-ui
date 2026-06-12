import { useMemo } from 'react';
import { labelSlots } from '@kedataindo/slots';
import { tw } from '../tw-merge';
import type { LabelProps } from './index.types';

export function useLabel(props: LabelProps) {
  const slots = useMemo(() => labelSlots({ withParts: true }), []);

  const getRootProps = () => ({
    className: tw(slots.root(), props.classNames?.root, props.className),
    htmlFor: props.htmlFor,
    'data-required': props.required,
    'data-disabled': props.disabled,
    'data-testid': props['data-testid'],
  });

  return {
    children: props.children,
    getRootProps,
  };
}
