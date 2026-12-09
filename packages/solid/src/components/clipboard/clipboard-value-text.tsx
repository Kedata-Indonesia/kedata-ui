import { mergeProps } from '@zag-js/solid'
import { type HTMLProps, type PolymorphicProps, kedata } from '../factory.tsx'
import { useClipboardContext } from './use-clipboard-context.ts'

export interface ClipboardValueTextBaseProps extends PolymorphicProps<'span'> {}
export interface ClipboardValueTextProps extends HTMLProps<'span'>, ClipboardValueTextBaseProps {}

export const ClipboardValueText = (props: ClipboardValueTextProps) => {
  const api = useClipboardContext()
  const mergedProps = mergeProps(props)

  return <kedata.span {...mergedProps}>{props.children || api().value}</kedata.span>
}
