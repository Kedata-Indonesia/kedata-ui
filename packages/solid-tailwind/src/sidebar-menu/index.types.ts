import type { ColorPalette, SidebarMenuClassNames } from '@kedataindo/slots'
import type { Component, ComponentProps, JSX } from 'solid-js'

export type SidebarMenuItem = {
  id: string
  label: JSX.Element
  icon?: Component<JSX.SvgSVGAttributes<SVGSVGElement>>
  href?: string
  badge?: JSX.Element
  active?: boolean
  disabled?: boolean
  children?: SidebarMenuItem[]
  onClick?: () => void
}

export type SidebarMenuBaseProps = {
  items: SidebarMenuItem[]
  activeId?: string
  openIds?: string[]
  defaultOpenIds?: string[]
  onSelect?: (item: SidebarMenuItem) => void
  onOpenChange?: (openIds: string[]) => void
  ariaLabel?: string
  colorPalette?: ColorPalette
  withParts?: boolean
  classNames?: SidebarMenuClassNames
  class?: string
  'data-testid'?: string
}

export type SidebarMenuProps = Omit<ComponentProps<'nav'>, 'onSelect'> & SidebarMenuBaseProps
