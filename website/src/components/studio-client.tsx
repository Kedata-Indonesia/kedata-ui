'use client'
import type { CSSProperties } from 'react'
import { StudioApp } from '~/components/studio/StudioApp'

interface Props {
  framework?: 'react' | 'vue' | 'solid'
}

export const StudioClient = (props: Props) => {
  return (
    <div style={{ '--studio-height': 'calc(100dvh - 4rem)' } as CSSProperties}>
      <StudioApp framework={props.framework} />
    </div>
  )
}
