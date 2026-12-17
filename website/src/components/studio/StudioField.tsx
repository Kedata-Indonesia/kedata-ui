import type { ReactNode } from 'react'
import { styled } from 'styled-system/jsx'

interface Props {
  label: string
  children: ReactNode
}

export const StudioField = (props: Props) => {
  const { label, children } = props
  return (
    <styled.label display="flex" flexDirection="column" gap="1.5" fontSize="xs" color="fg.muted">
      <styled.span fontWeight="medium">{label}</styled.span>
      {children}
    </styled.label>
  )
}
