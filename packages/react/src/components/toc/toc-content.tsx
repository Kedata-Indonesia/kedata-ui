import { forwardRef } from 'react'
import { type HTMLProps, type PolymorphicProps, kedata } from '../factory.ts'

export interface TocContentBaseProps extends PolymorphicProps {}
export interface TocContentProps extends HTMLProps<'article'>, TocContentBaseProps {}

export const TocContent = forwardRef<HTMLElement, TocContentProps>((props, ref) => {
  return <kedata.article {...props} ref={ref} />
})

TocContent.displayName = 'TocContent'
