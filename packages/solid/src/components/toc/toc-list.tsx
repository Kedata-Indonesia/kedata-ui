import { mergeProps } from '@zag-js/solid'
import { type HTMLProps, type PolymorphicProps, kedata } from '../factory.tsx'
import { useTocContext } from './use-toc-context.ts'

export interface TocListBaseProps extends PolymorphicProps<'ul'> {}
export interface TocListProps extends HTMLProps<'ul'>, TocListBaseProps {}

export const TocList = (props: TocListProps) => {
  const toc = useTocContext()
  const mergedProps = mergeProps(() => toc().getListProps(), props)

  return <kedata.ul {...mergedProps} />
}
