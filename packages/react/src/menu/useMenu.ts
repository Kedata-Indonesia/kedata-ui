import { useMemo, useState, useRef, useEffect } from 'react';
import { menuSlots } from '@kedataindo/slots';
import { tw } from '../tw-merge';
import { getColorPaletteClass } from '../use-color-palette';
import type { MenuItem, MenuProps } from './index.types';

export function useMenu(props: MenuProps) {
  const [internalOpen, setInternalOpen] = useState(props.defaultOpen ?? false);
  const isControlled = props.open !== undefined;
  const open = isControlled ? props.open : internalOpen;
  const wrapperRef = useRef<HTMLDivElement>(null);

  const slots = useMemo(() => menuSlots({ withParts: true }), []);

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
    'aria-haspopup': true,
    'aria-expanded': open,
    'data-testid': props['data-testid']
      ? `${props['data-testid']}-trigger`
      : undefined,
  });

  const getContentProps = () => ({
    className: tw(slots.content(), props.classNames?.content, props.className),
    role: 'menu',
  });

  const getItemProps = (item: MenuItem) => {
    const colorPaletteClass = item.colorPalette
      ? getColorPaletteClass(item.colorPalette)
      : '';

    return {
      className: tw(slots.item(), colorPaletteClass, props.classNames?.item),
      role: 'menuitem',
      onClick: () => {
        if (!item.disabled) {
          item.onClick?.();
          setOpen(false);
        }
      },
      'data-disabled': item.disabled,
      'data-color-palette': item.colorPalette,
    };
  };

  const getItemLabelProps = () => ({
    className: tw(slots.itemLabel(), props.classNames?.itemLabel),
  });

  const getItemStartIconProps = () => ({
    className: tw(slots.itemStartIcon(), props.classNames?.itemStartIcon),
    'aria-hidden': true,
  });

  const getSeparatorProps = () => ({
    className: tw(slots.separator(), props.classNames?.separator),
  });

  return {
    open,
    items: props.items,
    trigger: props.trigger,
    getWrapperProps,
    getTriggerProps,
    getContentProps,
    getItemProps,
    getItemLabelProps,
    getItemStartIconProps,
    getSeparatorProps,
  };
}
