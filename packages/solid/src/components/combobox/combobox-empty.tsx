import { createMemo, Show } from 'solid-js'
import { type HTMLProps, type PolymorphicProps, kedata } from '../factory.tsx'
import { comboboxAnatomy } from './combobox.anatomy.ts'
import { useComboboxContext } from './use-combobox-context.ts'

const parts = comboboxAnatomy.build()

export interface ComboboxEmptyBaseProps extends PolymorphicProps<'div'> {}
export interface ComboboxEmptyProps extends HTMLProps<'div'>, ComboboxEmptyBaseProps {}

export const ComboboxEmpty = (props: ComboboxEmptyProps) => {
  const combobox = useComboboxContext()
  const size = createMemo(() => combobox().collection.size)

  return (
    <Show when={size() === 0}>
      <kedata.div {...parts.empty.attrs} {...props} role="presentation" />
    </Show>
  )
}
