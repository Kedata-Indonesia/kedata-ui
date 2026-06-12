import { useMemo } from 'react';
import { errorMessageSlots } from '@kedataindo/slots';
import { tw } from '../tw-merge';
import type { ErrorMessageProps } from './index.types';

export function useErrorMessage(props: ErrorMessageProps) {
  const slots = useMemo(() => errorMessageSlots({ withParts: true }), []);

  const getRootProps = () => ({
    className: tw(slots.root(), props.classNames?.root, props.className),
    'data-testid': props['data-testid'],
  });

  return {
    children: props.children,
    getRootProps,
  };
}
