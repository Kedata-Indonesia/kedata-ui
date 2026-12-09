import { mergeProps } from '@zag-js/solid'
import { type HTMLProps, type PolymorphicProps, kedata } from '../factory.tsx'
import { useAngleSliderContext } from './use-angle-slider-context.ts'

export interface AngleSliderControlBaseProps extends PolymorphicProps<'div'> {}
export interface AngleSliderControlProps extends HTMLProps<'div'>, AngleSliderControlBaseProps {}

export const AngleSliderControl = (props: AngleSliderControlProps) => {
  const api = useAngleSliderContext()
  const mergedProps = mergeProps(() => api().getControlProps(), props)

  return <kedata.div {...mergedProps} />
}
