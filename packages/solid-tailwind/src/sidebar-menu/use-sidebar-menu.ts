import { createMemo, createSignal, mergeProps, splitProps } from 'solid-js'
import type { ComponentProps, ValidComponent } from 'solid-js'
import clsx from 'clsx'
import { sidebarMenuSlots } from '@kedataindo/slots/sidebar-menu'
import { useBaseProps } from '../base-props'
import { useClassNames } from '../class-names'
import { useTwMerge } from '../tw-merge'
import useColorPalette from '../use-color-palette'
import type { SidebarMenuItem, SidebarMenuProps } from './index.types'
import type { PropsGetterParams } from '../types'

const defaultSidebarMenuProps: Partial<SidebarMenuProps> = {
  defaultOpenIds: [],
}

const useSidebarMenu = (inProps: SidebarMenuProps) => {
  const props = useBaseProps('SidebarMenu', inProps, defaultSidebarMenuProps)
  const classNames = useClassNames('SidebarMenu', props)
  const colorPaletteClassName = useColorPalette(() => props.colorPalette)
  const twMerge = useTwMerge()

  const [internalOpenIds, setInternalOpenIds] = createSignal<string[]>(props.defaultOpenIds ?? [])
  const openIds = () => props.openIds ?? internalOpenIds()

  const slots = createMemo(() => sidebarMenuSlots({ withParts: props.withParts }))
  const isOpen = (id: string) => openIds().includes(id)

  const toggle = (item: SidebarMenuItem) => {
    if (item.disabled) return
    const next = isOpen(item.id) ? openIds().filter((id) => id !== item.id) : [...openIds(), item.id]
    if (props.openIds === undefined) setInternalOpenIds(next)
    props.onOpenChange?.(next)
  }

  const select = (item: SidebarMenuItem) => {
    if (item.disabled) return
    item.onClick?.()
    props.onSelect?.(item)
  }

  const [, rootProps] = splitProps(props, omittedProps)

  const getRootProps = <T extends ValidComponent = 'nav'>() => {
    return mergeProps(
      () => rootProps,
      () => ({
        class: twMerge(clsx(slots().root(), colorPaletteClassName(), classNames()?.root, props.class)),
        'aria-label': props.ariaLabel ?? 'Sidebar menu',
        'data-testid': props['data-testid'],
      }),
    ) as ComponentProps<T>
  }

  const getListProps = <T extends ValidComponent = 'ul'>(params: PropsGetterParams = {}) =>
    mergeProps(() => ({
      class: twMerge(clsx(slots().list(), classNames()?.list, params.class)),
    })) as ComponentProps<T>

  const getItemProps = <T extends ValidComponent = 'li'>(params: PropsGetterParams = {}) =>
    mergeProps(() => ({
      class: twMerge(clsx(slots().item(), classNames()?.item, params.class)),
    })) as ComponentProps<T>

  const getCollapseProps = (item: SidebarMenuItem) =>
    mergeProps(() => ({
      class: twMerge(clsx(slots().collapse(), classNames()?.collapse)),
      'data-open': isOpen(item.id),
      'aria-hidden': !isOpen(item.id),
    }))

  const getGroupProps = <T extends ValidComponent = 'ul'>(params: PropsGetterParams = {}) =>
    mergeProps(() => ({
      class: twMerge(clsx(slots().group(), classNames()?.group, params.class)),
    })) as ComponentProps<T>

  const getTriggerProps = (item: SidebarMenuItem, active: boolean, hasChildren: boolean) => {
    return mergeProps(() => ({
      class: twMerge(clsx(slots().trigger(), classNames()?.trigger)),
      'data-active': active,
      'data-disabled': item.disabled,
      'aria-current': active ? ('page' as const) : undefined,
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
    }))
  }

  const getItemIconProps = () =>
    mergeProps(() => ({
      class: twMerge(clsx(slots().itemIcon(), classNames()?.itemIcon)),
      'aria-hidden': true,
    }))

  const getItemLabelProps = () =>
    mergeProps(() => ({
      class: twMerge(clsx(slots().itemLabel(), classNames()?.itemLabel)),
    }))

  const getItemBadgeProps = () =>
    mergeProps(() => ({
      class: twMerge(clsx(slots().itemBadge(), classNames()?.itemBadge)),
    }))

  const getItemIndicatorProps = (item: SidebarMenuItem) =>
    mergeProps(() => ({
      class: twMerge(clsx(slots().itemIndicator(), classNames()?.itemIndicator)),
      'data-open': isOpen(item.id),
      'aria-hidden': true,
    }))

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

const omittedProps: Array<keyof SidebarMenuProps> = [
  'items',
  'activeId',
  'openIds',
  'defaultOpenIds',
  'onSelect',
  'onOpenChange',
  'ariaLabel',
  'colorPalette',
  'classNames',
  'withParts',
]

export default useSidebarMenu
