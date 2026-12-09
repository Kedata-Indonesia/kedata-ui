'use client'

import { mergeProps } from '@zag-js/react'
import { type Ref, forwardRef } from 'react'
import { type HTMLProps, type PolymorphicProps, kedata } from '../factory.ts'
import type { PaginationAnchorProps } from './use-pagination.ts'
import { usePaginationContext } from './use-pagination-context.ts'

export interface PaginationNextTriggerBaseProps extends PolymorphicProps {}
export interface PaginationNextTriggerProps
  extends HTMLProps<'button'>, PaginationAnchorProps, PaginationNextTriggerBaseProps {}

export const PaginationNextTrigger = forwardRef<HTMLButtonElement | HTMLAnchorElement, PaginationNextTriggerProps>(
  (props, ref) => {
    const pagination = usePaginationContext()
    const mergedProps = mergeProps(pagination.getNextTriggerProps(), props)

    if (pagination.type === 'link') return <kedata.a {...mergedProps} ref={ref as Ref<HTMLAnchorElement>} />

    return <kedata.button {...mergedProps} ref={ref as Ref<HTMLButtonElement>} />
  },
)

PaginationNextTrigger.displayName = 'PaginationNextTrigger'
