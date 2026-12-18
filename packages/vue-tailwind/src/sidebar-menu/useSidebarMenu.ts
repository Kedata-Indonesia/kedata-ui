import { computed, ref, type HTMLAttributes } from 'vue'
import { tw } from '@kedataindo/slots'
import { sidebarMenuSlots } from '@kedataindo/slots/sidebar-menu'
import { useColorPalette } from '../use-color-palette'
import type { SidebarMenuItem, SidebarMenuProps } from './index.types'

const useSidebarMenu = (props: SidebarMenuProps) => {
  const internalOpenIds = ref<string[]>(props.defaultOpenIds ?? [])
  const openIds = computed(() => props.openIds ?? internalOpenIds.value)
  const colorPaletteClass = useColorPalette(() => props.colorPalette)
  const slots = computed(() => sidebarMenuSlots({ withParts: props.withParts }))

  const isOpen = (id: string) => openIds.value.includes(id)

  const toggle = (item: SidebarMenuItem) => {
    if (item.disabled) return
    const next = isOpen(item.id) ? openIds.value.filter((id) => id !== item.id) : [...openIds.value, item.id]
    if (props.openIds === undefined) internalOpenIds.value = next
    props.onOpenChange?.(next)
  }

  const select = (item: SidebarMenuItem) => {
    if (item.disabled) return
    item.onClick?.()
    props.onSelect?.(item)
  }

  const getRootProps = () =>
    ({
      class: tw(slots.value.root(), colorPaletteClass.value, props.classNames?.root, props.class),
      'aria-label': props.ariaLabel ?? 'Sidebar menu',
      'data-testid': props['data-testid'],
    }) as HTMLAttributes

  const getListProps = () =>
    ({
      class: tw(slots.value.list(), props.classNames?.list),
    }) as HTMLAttributes

  const getItemProps = () =>
    ({
      class: tw(slots.value.item(), props.classNames?.item),
    }) as HTMLAttributes

  const getCollapseProps = (item: SidebarMenuItem) =>
    ({
      class: tw(slots.value.collapse(), props.classNames?.collapse),
      'data-open': isOpen(item.id),
      'aria-hidden': !isOpen(item.id),
    }) as HTMLAttributes

  const getGroupProps = () =>
    ({
      class: tw(slots.value.group(), props.classNames?.group),
    }) as HTMLAttributes

  const getTriggerProps = (item: SidebarMenuItem, active: boolean, hasChildren: boolean) =>
    ({
      class: tw(slots.value.trigger(), props.classNames?.trigger),
      'data-active': active,
      'data-disabled': item.disabled,
      'aria-current': active ? 'page' : undefined,
      'aria-disabled': item.disabled ? true : undefined,
      'aria-expanded': hasChildren ? isOpen(item.id) : undefined,
      onClick: (event: MouseEvent) => {
        if (item.disabled) {
          event.preventDefault()
          return
        }
        if (hasChildren) toggle(item)
        else select(item)
      },
    }) as HTMLAttributes

  const getItemIconProps = () =>
    ({
      class: tw(slots.value.itemIcon(), props.classNames?.itemIcon),
      'aria-hidden': true,
    }) as HTMLAttributes

  const getItemLabelProps = () =>
    ({
      class: tw(slots.value.itemLabel(), props.classNames?.itemLabel),
    }) as HTMLAttributes

  const getItemBadgeProps = () =>
    ({
      class: tw(slots.value.itemBadge(), props.classNames?.itemBadge),
    }) as HTMLAttributes

  const getItemIndicatorProps = (item: SidebarMenuItem) =>
    ({
      class: tw(slots.value.itemIndicator(), props.classNames?.itemIndicator),
      'data-open': isOpen(item.id),
      'aria-hidden': true,
    }) as HTMLAttributes

  return {
    getItems: () => props.items,
    getActiveId: () => props.activeId,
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

export default useSidebarMenu
