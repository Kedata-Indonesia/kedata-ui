import { mergeProps } from '@zag-js/solid'
import { type HTMLProps, type PolymorphicProps, kedata } from '../factory.tsx'
import { useFieldContext } from './use-field-context.ts'

export interface FieldInputBaseProps extends PolymorphicProps<'input'> {}
export interface FieldInputProps extends HTMLProps<'input'>, FieldInputBaseProps {}

export const FieldInput = (props: FieldInputProps) => {
  const field = useFieldContext()
  const mergedProps = mergeProps(() => field?.().getInputProps(), props)

  return <kedata.input {...mergedProps} />
}
