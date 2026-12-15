import { renderMatrix, renderRepeater } from './dom-field-repeater'
import { renderFile, renderSignature } from './dom-field-signature-file'
import type { FieldRenderContext } from './dom-utils'

export function renderAdvancedField(ctx: FieldRenderContext): HTMLElement | null {
  switch (ctx.field.type) {
    case 'signature':
      return renderSignature(ctx)
    case 'file':
      return renderFile(ctx)
    case 'repeater':
      return renderRepeater(ctx)
    case 'matrix':
      return renderMatrix(ctx)
    default:
      return null
  }
}
