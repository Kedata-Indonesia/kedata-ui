import { mergeProps } from '@zag-js/solid'
import { type HTMLProps, type PolymorphicProps, kedata } from '../factory.tsx'
import { useStepsContext } from './use-steps-context.ts'

export interface StepsCompletedContentBaseProps extends PolymorphicProps<'div'> {}
export interface StepsCompletedContentProps extends HTMLProps<'div'>, StepsCompletedContentBaseProps {}

export const StepsCompletedContent = (props: StepsCompletedContentProps) => {
  const steps = useStepsContext()
  const mergedProps = mergeProps(() => steps().getContentProps({ index: steps().count }), props)

  return <kedata.div {...mergedProps} />
}
