'use client'
import type { Assign, PolymorphicProps } from '@kedataindo/react'
import { kedata } from '@kedataindo/react/factory'
import { type TableVariantProps, table } from 'styled-system/recipes'
import type { HTMLStyledProps } from 'styled-system/types'
import { createStyleContext } from '~/lib/create-style-context'

const { withProvider, withContext } = createStyleContext(table)

export interface RootProps extends Assign<HTMLStyledProps<'table'>, PolymorphicProps>, TableVariantProps {}
export const Root = withProvider<HTMLTableElement, RootProps>(kedata.table, 'root')

export const Body = withContext<HTMLTableSectionElement, Assign<HTMLStyledProps<'tbody'>, PolymorphicProps>>(
  kedata.tbody,
  'body',
)

export const Caption = withContext<HTMLTableCaptionElement, Assign<HTMLStyledProps<'caption'>, PolymorphicProps>>(
  kedata.caption,
  'caption',
)

export const Cell = withContext<HTMLTableCellElement, Assign<HTMLStyledProps<'td'>, PolymorphicProps>>(
  kedata.td,
  'cell',
)

export const Foot = withContext<HTMLTableSectionElement, Assign<HTMLStyledProps<'tfoot'>, PolymorphicProps>>(
  kedata.tfoot,
  'footer',
)

export const Head = withContext<HTMLTableSectionElement, Assign<HTMLStyledProps<'head'>, PolymorphicProps>>(
  kedata.thead,
  'head',
)

export const Header = withContext<HTMLTableCellElement, Assign<HTMLStyledProps<'th'>, PolymorphicProps>>(
  kedata.th,
  'header',
)

export const Row = withContext<HTMLTableRowElement, Assign<HTMLStyledProps<'tr'>, PolymorphicProps>>(kedata.tr, 'row')
