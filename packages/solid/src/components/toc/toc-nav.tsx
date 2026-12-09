import { mergeProps } from '@zag-js/solid'
import { type HTMLProps, type PolymorphicProps, kedata } from '../factory.tsx'
import { useTocContext } from './use-toc-context.ts'

export interface TocNavBaseProps extends PolymorphicProps<'nav'> {
  placement?: 'left' | 'right'
}
export interface TocNavProps extends HTMLProps<'nav'>, TocNavBaseProps {}

export const TocNav = (props: TocNavProps) => {
  const { placement, ...rest } = props
  const toc = useTocContext()
  const mergedProps = mergeProps(() => toc().getNavProps(), rest)
  return <kedata.nav {...mergedProps} data-placement={placement} />
}
