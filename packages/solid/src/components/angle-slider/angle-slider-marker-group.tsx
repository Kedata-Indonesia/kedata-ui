import { mergeProps } from '@zag-js/solid'
import { type HTMLProps, type PolymorphicProps, kedata } from '../factory.tsx'
import { useAngleSliderContext } from './use-angle-slider-context.ts'

export interface AngleSliderMarkerGroupBaseProps extends PolymorphicProps<'div'> {}
export interface AngleSliderMarkerGroupProps extends HTMLProps<'div'>, AngleSliderMarkerGroupBaseProps {}

export const AngleSliderMarkerGroup = (props: AngleSliderMarkerGroupProps) => {
  const api = useAngleSliderContext()
  const mergedProps = mergeProps(() => api().getMarkerGroupProps(), props)

  return <kedata.div {...mergedProps} />
}
