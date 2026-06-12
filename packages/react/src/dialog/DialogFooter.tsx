import { useMemo } from 'react';
import { dialogFooterSlots } from '@kedataindo/slots';
import { tw } from '../tw-merge';
import type { DialogFooterProps } from './index.types';

export function DialogFooter(props: DialogFooterProps) {
  const slots = useMemo(() => dialogFooterSlots({ withParts: true }), []);

  return (
    <div
      className={tw(slots.root(), props.classNames?.root, props.className)}
      data-testid={props['data-testid']}
    >
      {props.children}
    </div>
  );
}
