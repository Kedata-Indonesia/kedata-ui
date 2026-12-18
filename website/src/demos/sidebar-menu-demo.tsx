'use client'

import { ChevronLeftIcon, HomeIcon, LogOutIcon, SettingsIcon, UserIcon, UsersIcon } from 'lucide-react'
import { useState } from 'react'
import { SidebarMenu, type SidebarMenuItem } from '~/components/ui/sidebar-menu'
import {
  bottomClass,
  brandClass,
  headerClass,
  logoClass,
  logoMarkClass,
  panelClass,
  toggleClass,
  toggleIconClass,
} from '~/components/ui/sidebar-menu.styles'

export type DemoItem = SidebarMenuItem

export const defaultItems: DemoItem[] = [
  { id: 'home', label: 'Home', icon: <HomeIcon /> },
  {
    id: 'settings',
    label: 'Settings',
    icon: <SettingsIcon />,
    children: [
      { id: 'profile', label: 'Profile', icon: <UserIcon /> },
      { id: 'users', label: 'Users', icon: <UsersIcon />, badge: 12 },
      { id: 'billing', label: 'Billing', disabled: true },
    ],
  },
]

export const bottomItems: DemoItem[] = [{ id: 'logout', label: 'Logout', icon: <LogOutIcon /> }]

type SidebarMenuDemoProps = {
  items?: DemoItem[]
  footerItems?: DemoItem[]
  mini?: boolean
  showLogo?: boolean
  onToggleMini?: () => void
}

export const SidebarMenuDemo = (props: SidebarMenuDemoProps) => {
  const { items = defaultItems, footerItems, mini = false, showLogo = false, onToggleMini } = props
  const [activeId, setActiveId] = useState('home')

  return (
    <div className={panelClass} data-mini={mini}>
      {showLogo && (
        <div className={headerClass}>
          <div className={logoClass} data-mini={mini}>
            <span className={logoMarkClass}>K</span>
            <span className={brandClass} data-mini={mini}>
              Kedata
            </span>
          </div>
        </div>
      )}
      {onToggleMini && (
        <button
          type="button"
          className={toggleClass}
          aria-label={mini ? 'Expand sidebar' : 'Collapse sidebar'}
          onClick={onToggleMini}
        >
          <ChevronLeftIcon className={toggleIconClass} style={{ transform: mini ? 'rotate(180deg)' : undefined }} />
        </button>
      )}
      <SidebarMenu
        items={items}
        activeId={activeId}
        defaultOpenIds={['settings']}
        mini={mini}
        onSelect={(item) => setActiveId(item.id)}
      />
      {footerItems && footerItems.length > 0 && (
        <div className={bottomClass} data-mini={mini}>
          <SidebarMenu
            items={footerItems}
            activeId={activeId}
            ariaLabel="Sidebar footer menu"
            mini={mini}
            onSelect={(item) => setActiveId(item.id)}
          />
        </div>
      )}
    </div>
  )
}
