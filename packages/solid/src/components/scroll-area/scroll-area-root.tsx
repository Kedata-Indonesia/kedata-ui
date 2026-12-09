import { mergeProps } from '@zag-js/solid'
import type { Assign } from '../../types.ts'
import { createSplitProps } from '../../utils/create-split-props.ts'
import { type HTMLProps, type PolymorphicProps, kedata } from '../factory.tsx'
import { type UseScrollAreaProps, useScrollArea } from './use-scroll-area.ts'
import { ScrollAreaProvider } from './use-scroll-area-context.ts'

export interface ScrollAreaRootBaseProps extends UseScrollAreaProps, PolymorphicProps<'div'> {}
export interface ScrollAreaRootProps extends Assign<HTMLProps<'div'>, ScrollAreaRootBaseProps> {}

export const ScrollAreaRoot = (props: ScrollAreaRootProps) => {
  const [useScrollAreaProps, localProps] = createSplitProps<UseScrollAreaProps>()(props, ['id', 'ids'])
  const scrollArea = useScrollArea(useScrollAreaProps)
  const mergedProps = mergeProps(() => scrollArea().getRootProps(), localProps)

  return (
    <ScrollAreaProvider value={scrollArea}>
      <kedata.div {...mergedProps} />
    </ScrollAreaProvider>
  )
}
