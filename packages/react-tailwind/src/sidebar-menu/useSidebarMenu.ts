import { useMemo, useState, type MouseEvent } from 'react'
import { sidebarMenuSlots } from '@kedataindo/slots'
import { tw } from '../tw-merge'
import { useColorPalette } from '../use-color-palette'
import type { SidebarMenuItem, SidebarMenuProps } from './index.types'

export function useSidebarMenu(props: SidebarMenuProps) {
  const [internalOpenIds, setInternalOpenIds] = useState(props.defaultOpenIds ?? [])
  const openIds = props.openIds ?? internalOpenIds
  const colorPaletteClass = useColorPalette(props.colorPalette)
  const withParts = props.withParts ?? true
  const slots = useMemo(() => sidebarMenuSlots({ withParts }), [withParts])

  const isOpen = (id: string) => openIds.includes(id)

  const toggle = (item: SidebarMenuItem) => {
    if (item.disabled) return
    const next = isOpen(item.id) ? openIds.filter((id) => id !== item.id) : [...openIds, item.id]
    if (props.openIds === undefined) setInternalOpenIds(next)
    props.onOpenChange?.(next)
  }

  const select = (item: SidebarMenuItem) => {
    if (item.disabled) return
    item.onClick?.()
    props.onSelect?.(item)
  }

  const getRootProps = () => ({
    className: tw(slots.root(), colorPaletteClass, props.classNames?.root, props.className),
    'aria-label': props.ariaLabel ?? 'Sidebar menu',
    'data-testid': props['data-testid'],
  })

  const getListProps = () => ({
    className: tw(slots.list(), props.classNames?.list),
  })

  const getItemProps = () => ({
    className: tw(slots.item(), props.classNames?.item),
  })

  const getCollapseProps = (item: SidebarMenuItem) => ({
    className: tw(slots.collapse(), props.classNames?.collapse),
    'data-open': isOpen(item.id),
    'aria-hidden': !isOpen(item.id),
  })

  const getGroupProps = () => ({
    className: tw(slots.group(), props.classNames?.group),
  })

  const getTriggerProps = (item: SidebarMenuItem, active: boolean, hasChildren: boolean) => ({
    className: tw(slots.trigger(), props.classNames?.trigger),
    onClick: (event: MouseEvent<HTMLElement>) => {
      if (item.disabled) {
        event.preventDefault()
        return
      }
      if (hasChildren) toggle(item)
      else select(item)
    },
    'data-active': active,
    'data-disabled': item.disabled,
    'aria-current': active ? ('page' as const) : undefined,
    'aria-disabled': item.disabled ? true : undefined,
    'aria-expanded': hasChildren ? isOpen(item.id) : undefined,
  })

  const getItemIconProps = () => ({
    className: tw(slots.itemIcon(), props.classNames?.itemIcon),
    'aria-hidden': true,
  })

  const getItemLabelProps = () => ({
    className: tw(slots.itemLabel(), props.classNames?.itemLabel),
  })

  const getItemBadgeProps = () => ({
    className: tw(slots.itemBadge(), props.classNames?.itemBadge),
  })

  const getItemIndicatorProps = (item: SidebarMenuItem) => ({
    className: tw(slots.itemIndicator(), props.classNames?.itemIndicator),
    'data-open': isOpen(item.id),
    'aria-hidden': true,
  })

  return {
    items: props.items,
    activeId: props.activeId,
    isOpen,
    getRootProps,
    getListProps,
    getItemProps,
    getCollapseProps,
    getGroupProps,
    getTriggerProps,
    getItemIconProps,
    getItemLabelProps,
    getItemBadgeProps,
    getItemIndicatorProps,
  }
}
