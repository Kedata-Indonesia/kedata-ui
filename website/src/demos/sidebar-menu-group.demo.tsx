'use client'

import { BriefcaseIcon, CompassIcon, LayoutDashboardIcon } from 'lucide-react'
import { useState } from 'react'
import { SidebarMenu, type SidebarMenuItem } from '~/components/ui/sidebar-menu'
import { panelClass, sectionClass, sectionLabelClass } from '~/components/ui/sidebar-menu.styles'

const sections: { id: string; label: string; items: SidebarMenuItem[] }[] = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    items: [{ id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboardIcon /> }],
  },
  {
    id: 'program',
    label: 'Program',
    items: [
      { id: 'explore', label: 'Jelajahi Program', icon: <CompassIcon /> },
      { id: 'my-programs', label: 'Program Saya', icon: <BriefcaseIcon /> },
    ],
  },
]

export const Demo = () => {
  const [activeId, setActiveId] = useState('dashboard')

  return (
    <div className={panelClass}>
      {sections.map((section) => (
        <div key={section.id} className={sectionClass}>
          <span className={sectionLabelClass}>{section.label}</span>
          <SidebarMenu
            items={section.items}
            activeId={activeId}
            ariaLabel={`${section.label} menu`}
            onSelect={(item) => setActiveId(item.id)}
          />
        </div>
      ))}
    </div>
  )
}
