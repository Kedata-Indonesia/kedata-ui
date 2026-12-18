'use client'

import { useState } from 'react'
import { SidebarMenuDemo } from './sidebar-menu-demo'

export const Demo = () => {
  const [mini, setMini] = useState(false)

  return <SidebarMenuDemo mini={mini} showLogo onToggleMini={() => setMini((current) => !current)} />
}
