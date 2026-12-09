import { type HTMLProps, type PolymorphicProps, kedata } from '../factory.tsx'

export interface TocContentBaseProps extends PolymorphicProps<'article'> {}
export interface TocContentProps extends HTMLProps<'article'>, TocContentBaseProps {}

export const TocContent = (props: TocContentProps) => {
  return <kedata.article {...props} />
}
