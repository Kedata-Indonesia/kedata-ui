import { mergeProps } from '@zag-js/solid'
import { For, Show } from 'solid-js'
import { type HTMLProps, type PolymorphicProps, kedata } from '../factory.tsx'
import { useSignaturePadContext } from './use-signature-pad-context.ts'

export interface SignaturePadSegmentBaseProps extends PolymorphicProps<'svg'> {}
export interface SignaturePadSegmentProps extends HTMLProps<'svg'>, SignaturePadSegmentBaseProps {}

export const SignaturePadSegment = (props: SignaturePadSegmentProps) => {
  const signaturePad = useSignaturePadContext()
  const mergedProps = mergeProps(() => signaturePad().getSegmentProps(), props)

  return (
    <kedata.svg {...mergedProps}>
      <kedata.title>Signature</kedata.title>
      <For each={signaturePad().paths}>
        {(path) => <kedata.path {...signaturePad().getSegmentPathProps({ path })} />}
      </For>
      <Show when={signaturePad().currentPath}>
        {/* @ts-expect-error */}
        <kedata.path {...signaturePad().getSegmentPathProps({ path: signaturePad().currentPath })} />
      </Show>
    </kedata.svg>
  )
}
