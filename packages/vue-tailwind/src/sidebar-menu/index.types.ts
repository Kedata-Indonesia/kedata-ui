import type { ColorPalette, SidebarMenuClassNames } from '@kedataindo/slots'
import type { Component } from 'vue'

export type SidebarMenuItem = {
  id: string
  label: string
  icon?: Component
  href?: string
  badge?: string | number
  active?: boolean
  disabled?: boolean
  children?: SidebarMenuItem[]
  onClick?: () => void
}

export type SidebarMenuProps = {
  items: SidebarMenuItem[]
  activeId?: string
  openIds?: string[]
  defaultOpenIds?: string[]
  onSelect?: (item: SidebarMenuItem) => void
  onOpenChange?: (openIds: string[]) => void
  ariaLabel?: string
  colorPalette?: ColorPalette
  withParts?: boolean
  class?: string
  classNames?: SidebarMenuClassNames
  'data-testid'?: string
}
