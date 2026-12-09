'use client'

import { mergeProps } from '@zag-js/react'
import { forwardRef } from 'react'
import { type HTMLProps, type PolymorphicProps, kedata } from '../factory.ts'
import { useScrollAreaContext } from './use-scroll-area-context.ts'
import { useScrollAreaScrollbarContext } from './use-scroll-area-scrollbar-context.ts'

export interface ScrollAreaThumbBaseProps extends PolymorphicProps {}
export interface ScrollAreaThumbProps extends HTMLProps<'div'>, ScrollAreaThumbBaseProps {}

export const ScrollAreaThumb = forwardRef<HTMLDivElement, ScrollAreaThumbProps>((props, ref) => {
  const scrollAreaApi = useScrollAreaContext()
  const scrollbarProps = useScrollAreaScrollbarContext()

  const mergedProps = mergeProps(scrollAreaApi.getThumbProps(scrollbarProps), props)

  return <kedata.div {...mergedProps} ref={ref} />
})

ScrollAreaThumb.displayName = 'ScrollAreaThumb'
