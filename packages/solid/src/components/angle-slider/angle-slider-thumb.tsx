import { mergeProps } from '@zag-js/solid'
import { type HTMLProps, type PolymorphicProps, kedata } from '../factory.tsx'
import { useAngleSliderContext } from './use-angle-slider-context.ts'

export interface AngleSliderThumbBaseProps extends PolymorphicProps<'div'> {}
export interface AngleSliderThumbProps extends HTMLProps<'div'>, AngleSliderThumbBaseProps {}

export const AngleSliderThumb = (props: AngleSliderThumbProps) => {
  const api = useAngleSliderContext()
  const mergedProps = mergeProps(() => api().getThumbProps(), props)

  return <kedata.div {...mergedProps} />
}
