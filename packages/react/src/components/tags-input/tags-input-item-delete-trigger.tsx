'use client'

import { mergeProps } from '@zag-js/react'
import { forwardRef } from 'react'
import { type HTMLProps, type PolymorphicProps, kedata } from '../factory.ts'
import { useTagsInputContext } from './use-tags-input-context.ts'
import { useTagsInputItemPropsContext } from './use-tags-input-item-props-context.ts'

export interface TagsInputItemDeleteTriggerBaseProps extends PolymorphicProps {}
export interface TagsInputItemDeleteTriggerProps extends HTMLProps<'button'>, TagsInputItemDeleteTriggerBaseProps {}

export const TagsInputItemDeleteTrigger = forwardRef<HTMLButtonElement, TagsInputItemDeleteTriggerProps>(
  (props, ref) => {
    const tagsInput = useTagsInputContext()
    const itemProps = useTagsInputItemPropsContext()
    const mergedProps = mergeProps(tagsInput.getItemDeleteTriggerProps(itemProps), props)

    return <kedata.button {...mergedProps} ref={ref} />
  },
)

TagsInputItemDeleteTrigger.displayName = 'TagsInputItemDeleteTrigger'
