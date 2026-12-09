import { mergeProps } from '@zag-js/solid'
import { type HTMLProps, type PolymorphicProps, kedata } from '../factory.tsx'
import { useDrawerContext } from './use-drawer-context.ts'

export interface DrawerGrabberIndicatorBaseProps extends PolymorphicProps<'div'> {}
export interface DrawerGrabberIndicatorProps extends HTMLProps<'div'>, DrawerGrabberIndicatorBaseProps {}

export const DrawerGrabberIndicator = (props: DrawerGrabberIndicatorProps) => {
  const drawer = useDrawerContext()
  const mergedProps = mergeProps(() => drawer().getGrabberIndicatorProps(), props)

  return <kedata.div {...mergedProps} />
}
