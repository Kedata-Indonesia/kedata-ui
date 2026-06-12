import { useMemo, useState } from 'react';
import { tooltipSlots } from '@kedataindo/slots';
import { tw } from '../tw-merge';
import type { TooltipProps } from './index.types';

export function useTooltip(props: TooltipProps) {
  const [open, setOpen] = useState(false);
  const slots = useMemo(() => tooltipSlots({ withParts: true }), []);

  const getTriggerProps = () => ({
    onMouseEnter: () => setOpen(true),
    onMouseLeave: () => setOpen(false),
    onFocus: () => setOpen(true),
    onBlur: () => setOpen(false),
  });

  const getContentProps = () => ({
    className: tw(slots.content(), props.classNames?.content, props.className),
    role: 'tooltip',
    'data-testid': props['data-testid'],
  });

  return {
    open,
    trigger: props.trigger,
    content: props.content,
    getTriggerProps,
    getContentProps,
  };
}
