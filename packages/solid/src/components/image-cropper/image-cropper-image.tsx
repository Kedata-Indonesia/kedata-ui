import { mergeProps } from '@zag-js/solid'
import { type HTMLProps, type PolymorphicProps, kedata } from '../factory.tsx'
import { useImageCropperContext } from './use-image-cropper-context.ts'

export interface ImageCropperImageBaseProps extends PolymorphicProps<'img'> {}
export interface ImageCropperImageProps extends HTMLProps<'img'>, ImageCropperImageBaseProps {}

export const ImageCropperImage = (props: ImageCropperImageProps) => {
  const api = useImageCropperContext()
  const mergedProps = mergeProps(() => api().getImageProps(), props)

  return <kedata.img {...mergedProps} />
}
