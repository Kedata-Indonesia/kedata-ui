import { useMemo } from 'react';
import { dialogBodySlots } from '@kedataindo/slots';
import { tw } from '../tw-merge';
import type { DialogBodyProps } from './index.types';

export function DialogBody(props: DialogBodyProps) {
  const slots = useMemo(() => dialogBodySlots({ withParts: true }), []);

  return (
    <div
      className={tw(slots.root(), props.classNames?.root, props.className)}
      data-testid={props['data-testid']}
    >
      {props.children}
    </div>
  );
}
