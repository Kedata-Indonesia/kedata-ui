import { useMemo, useState, useRef, useEffect } from 'react';
import { popoverSlots } from '@kedataindo/slots';
import { tw } from '../tw-merge';
import type { PopoverProps } from './index.types';

export function usePopover(props: PopoverProps) {
  const [internalOpen, setInternalOpen] = useState(props.defaultOpen ?? false);
  const isControlled = props.open !== undefined;
  const open = isControlled ? props.open : internalOpen;
  const wrapperRef = useRef<HTMLDivElement>(null);

  const slots = useMemo(() => popoverSlots({ withParts: true }), []);

  const setOpen = (value: boolean) => {
    if (!isControlled) setInternalOpen(value);
    props.onOpenChange?.(value);
  };

  const toggle = () => setOpen(!open);

  useEffect(() => {
    const handleClickOutside = (event: globalThis.MouseEvent) => {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };
    if (open) document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [open]);

  const getWrapperProps = () => ({
    ref: wrapperRef,
    className: 'relative inline-block',
  });

  const getTriggerProps = () => ({
    onClick: toggle,
    'aria-expanded': open,
  });

  const getContentProps = () => ({
    className: tw(slots.content(), props.classNames?.content, props.className),
    'data-testid': props['data-testid'],
  });

  return {
    open,
    trigger: props.trigger,
    children: props.children,
    getWrapperProps,
    getTriggerProps,
    getContentProps,
  };
}
