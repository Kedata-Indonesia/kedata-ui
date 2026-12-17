import type { ReactNode } from 'react'
import { styled } from 'styled-system/jsx'

export const SectionTitle = ({ children }: { children: ReactNode }) => (
  <styled.h3 fontSize="xs" textTransform="uppercase" letterSpacing="wider" color="fg.muted" fontWeight="semibold">
    {children}
  </styled.h3>
)
