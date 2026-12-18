import type { ColorPalette, SidebarMenuClassNames } from '@kedataindo/slots'
import type { ComponentType, ReactNode, SVGProps } from 'react'

export type SidebarMenuItem = {
  id: string
  label: ReactNode
  icon?: ComponentType<SVGProps<SVGSVGElement>>
  href?: string
  badge?: ReactNode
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
  className?: string
  classNames?: SidebarMenuClassNames
  'data-testid'?: string
}
