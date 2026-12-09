import { mergeProps } from '@zag-js/solid'
import { type HTMLProps, type PolymorphicProps, kedata } from '../factory.tsx'
import { useImageCropperContext } from './use-image-cropper-context.ts'

export interface ImageCropperSelectionBaseProps extends PolymorphicProps<'div'> {}
export interface ImageCropperSelectionProps extends HTMLProps<'div'>, ImageCropperSelectionBaseProps {}

export const ImageCropperSelection = (props: ImageCropperSelectionProps) => {
  const api = useImageCropperContext()
  const mergedProps = mergeProps(() => api().getSelectionProps(), props)

  return <kedata.div {...mergedProps} />
}
