'use client'
import type { Assign, PolymorphicProps } from '@kedataindo/react'
import { kedata } from '@kedataindo/react/factory'
import { alert } from 'styled-system/recipes'
import type { ComponentProps, HTMLStyledProps } from 'styled-system/types'
import { createStyleContext } from '~/lib/create-style-context'

const { withProvider, withContext } = createStyleContext(alert)

export type RootProps = ComponentProps<typeof Root>
export const Root = withProvider<HTMLDivElement, Assign<HTMLStyledProps<'div'>, PolymorphicProps>>(kedata.div, 'root')

export const Content = withContext<HTMLDivElement, Assign<HTMLStyledProps<'div'>, PolymorphicProps>>(
  kedata.div,
  'content',
)

export const Description = withContext<HTMLDivElement, Assign<HTMLStyledProps<'div'>, PolymorphicProps>>(
  kedata.div,
  'description',
)

export const Icon = withContext<HTMLOrSVGElement, Assign<HTMLStyledProps<'svg'>, PolymorphicProps>>(kedata.svg, 'icon')

export const Title = withContext<HTMLHeadingElement, Assign<HTMLStyledProps<'h5'>, PolymorphicProps>>(
  kedata.h5,
  'title',
)
