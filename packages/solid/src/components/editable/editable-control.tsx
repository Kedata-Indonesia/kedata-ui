import { mergeProps } from '@zag-js/solid'
import { type HTMLProps, type PolymorphicProps, kedata } from '../factory.tsx'
import { useEditableContext } from './use-editable-context.ts'

export interface EditableControlBaseProps extends PolymorphicProps<'div'> {}
export interface EditableControlProps extends HTMLProps<'div'>, EditableControlBaseProps {}

export const EditableControl = (props: EditableControlProps) => {
  const api = useEditableContext()
  const mergedProps = mergeProps(() => api().getControlProps(), props)

  return <kedata.div {...mergedProps} />
}
