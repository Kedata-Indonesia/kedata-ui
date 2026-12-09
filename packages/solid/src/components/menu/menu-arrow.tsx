import { mergeProps } from '@zag-js/solid'
import { type HTMLProps, type PolymorphicProps, kedata } from '../factory.tsx'
import { useMenuContext } from './use-menu-context.ts'

export interface MenuArrowBaseProps extends PolymorphicProps<'div'> {}
export interface MenuArrowProps extends HTMLProps<'div'>, MenuArrowBaseProps {}

export const MenuArrow = (props: MenuArrowProps) => {
  const context = useMenuContext()
  const mergedProps = mergeProps(() => context().getArrowProps(), props)

  return <kedata.div {...mergedProps} />
}
