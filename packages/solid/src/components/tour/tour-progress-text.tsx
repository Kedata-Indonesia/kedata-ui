import { mergeProps } from '@zag-js/solid'
import { type HTMLProps, type PolymorphicProps, kedata } from '../factory.tsx'
import { useTourContext } from './use-tour-context.ts'

export interface TourProgressTextBaseProps extends PolymorphicProps<'div'> {}
export interface TourProgressTextProps extends HTMLProps<'div'>, TourProgressTextBaseProps {}

export const TourProgressText = (props: TourProgressTextProps) => {
  const tour = useTourContext()
  const mergedProps = mergeProps(() => tour().getProgressTextProps(), props)

  return <kedata.div {...mergedProps}>{mergedProps.children || tour().getProgressText()}</kedata.div>
}
