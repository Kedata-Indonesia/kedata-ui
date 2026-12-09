import { mergeProps } from '@zag-js/solid'
import { type HTMLProps, type PolymorphicProps, kedata } from '../factory.tsx'
import { useTocContext } from './use-toc-context.ts'

export interface TocIndicatorBaseProps extends PolymorphicProps<'div'> {}
export interface TocIndicatorProps extends HTMLProps<'div'>, TocIndicatorBaseProps {}

export const TocIndicator = (props: TocIndicatorProps) => {
  const toc = useTocContext()
  const mergedProps = mergeProps(() => toc().getIndicatorProps(), props)
  return <kedata.div {...mergedProps} />
}
