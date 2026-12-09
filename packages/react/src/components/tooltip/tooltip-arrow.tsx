'use client'

import { mergeProps } from '@zag-js/react'
import { forwardRef } from 'react'
import { type HTMLProps, type PolymorphicProps, kedata } from '../factory.ts'
import { useTooltipContext } from './use-tooltip-context.ts'

export interface TooltipArrowBaseProps extends PolymorphicProps {}
export interface TooltipArrowProps extends HTMLProps<'div'>, TooltipArrowBaseProps {}

export const TooltipArrow = forwardRef<HTMLDivElement, TooltipArrowProps>((props, ref) => {
  const tooltip = useTooltipContext()
  const mergedProps = mergeProps(tooltip.getArrowProps(), props)

  return <kedata.div {...mergedProps} ref={ref} />
})

TooltipArrow.displayName = 'TooltipArrow'
