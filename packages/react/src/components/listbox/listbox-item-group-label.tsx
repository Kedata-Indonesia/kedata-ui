'use client'

import { mergeProps } from '@zag-js/react'
import { forwardRef } from 'react'
import { type HTMLProps, type PolymorphicProps, kedata } from '../factory.ts'
import { useListboxContext } from './use-listbox-context.ts'
import { useListboxItemGroupPropsContext } from './use-listbox-item-group-props.ts'

export interface ListboxItemGroupLabelBaseProps extends PolymorphicProps {}
export interface ListboxItemGroupLabelProps extends HTMLProps<'div'>, ListboxItemGroupLabelBaseProps {}

export const ListboxItemGroupLabel = forwardRef<HTMLDivElement, ListboxItemGroupLabelProps>((props, ref) => {
  const listbox = useListboxContext()
  const itemGroupProps = useListboxItemGroupPropsContext()
  const mergedProps = mergeProps(listbox.getItemGroupLabelProps({ htmlFor: itemGroupProps.id }), props)

  return <kedata.div {...mergedProps} ref={ref} />
})

ListboxItemGroupLabel.displayName = 'ListboxItemGroupLabel'
