import { mergeProps } from '@zag-js/solid'
import { Show } from 'solid-js'
import type { Assign } from '../../types.ts'
import { type HTMLProps, type PolymorphicProps, kedata } from '../factory.tsx'
import type { PaginationAnchorProps } from './use-pagination.ts'
import { usePaginationContext } from './use-pagination-context.ts'

export interface PaginationFirstTriggerBaseProps extends PolymorphicProps<'button' | 'a'> {}
export interface PaginationFirstTriggerProps
  extends Assign<HTMLProps<'button'>, PaginationAnchorProps>, PaginationFirstTriggerBaseProps {}

export const PaginationFirstTrigger = (props: PaginationFirstTriggerProps) => {
  const api = usePaginationContext()
  const mergedProps = mergeProps(() => api().getFirstTriggerProps(), props)

  return (
    <Show when={api().type === 'button'} fallback={<kedata.a {...(mergedProps as HTMLProps<'a'>)} />}>
      <kedata.button {...(mergedProps as HTMLProps<'button'>)} />
    </Show>
  )
}
