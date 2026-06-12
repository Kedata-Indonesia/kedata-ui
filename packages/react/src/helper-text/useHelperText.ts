import { useMemo } from 'react';
import { helperTextSlots } from '@kedataindo/slots';
import { tw } from '../tw-merge';
import type { HelperTextProps } from './index.types';

export function useHelperText(props: HelperTextProps) {
  const slots = useMemo(() => helperTextSlots({ withParts: true }), []);

  const getRootProps = () => ({
    className: tw(slots.root(), props.classNames?.root, props.className),
    'data-disabled': props.disabled,
    'data-testid': props['data-testid'],
  });

  return {
    children: props.children,
    getRootProps,
  };
}
