import { mergeProps } from '@zag-js/solid'
import { children } from 'solid-js'
import { type HTMLProps, type PolymorphicProps, kedata } from '../factory.tsx'
import { useListboxContext } from './use-listbox-context.ts'

export interface ListboxValueTextBaseProps extends PolymorphicProps<'span'> {
  /**
   * Text to display when no value is selected.
   */
  placeholder?: string
}
export interface ListboxValueTextProps extends HTMLProps<'span'>, ListboxValueTextBaseProps {}

export const ListboxValueText = (props: ListboxValueTextProps) => {
  const { placeholder, ...localprops } = props
  const listbox = useListboxContext()
  const mergedProps = mergeProps(() => listbox().getValueTextProps(), localprops)
  const resolved = children(() => props.children)

  return <kedata.span {...mergedProps}>{resolved() || listbox().valueAsString || placeholder}</kedata.span>
}
