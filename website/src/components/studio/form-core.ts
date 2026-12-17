// ponytail: studio reads custom-form source directly for live preview; switch to
// the built workspace package once website build depends on custom-form dist.
export type * from '../../../../packages/custom-form/src/types'
export { mountForm, type FormRendererHandle } from '../../../../packages/custom-form/src/dom-renderer'
