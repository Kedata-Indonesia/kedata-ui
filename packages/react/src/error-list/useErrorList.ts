import { useMemo } from 'react';
import { errorListSlots } from '@kedataindo/slots';
import { tw } from '../tw-merge';
import type { ErrorListProps } from './index.types';

export function useErrorList(props: ErrorListProps) {
  const slots = useMemo(() => errorListSlots({ withParts: true }), []);

  const getRootProps = () => ({
    className: tw(slots.root(), props.classNames?.root, props.className),
    'data-testid': props['data-testid'],
  });

  const getItemProps = () => ({
    className: tw(slots.item(), props.classNames?.item),
  });

  return {
    errors: props.errors,
    children: props.children,
    getRootProps,
    getItemProps,
  };
}
