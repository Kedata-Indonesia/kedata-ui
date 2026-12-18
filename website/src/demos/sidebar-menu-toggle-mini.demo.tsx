'use client'

import { useState } from 'react'
import { css } from 'styled-system/css'
import { SidebarMenuDemo } from './sidebar-menu-demo'

const wrapperClass = css({ display: 'flex', w: 'full', justifyContent: 'flex-start' })

export const Demo = () => {
  const [mini, setMini] = useState(false)

  return (
    <div className={wrapperClass}>
      <SidebarMenuDemo mini={mini} showLogo onToggleMini={() => setMini((current) => !current)} />
    </div>
  )
}
