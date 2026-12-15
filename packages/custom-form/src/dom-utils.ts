import type { EffectiveFieldState, FormField, FormStoreState } from './types'
import type { FormStore } from './store'

export interface FieldRenderContext {
  field: FormField
  value: unknown
  error?: string
  state: EffectiveFieldState
  store: FormStore
  formState: FormStoreState
}

export function el<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  className?: string,
  text?: string,
): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag)
  if (className) node.className = className
  if (text !== undefined) node.textContent = text
  return node
}

export function colSpan(field: FormField): number {
  return field.colSpan ?? 12
}

export function toInputString(value: unknown): string {
  if (value === undefined || value === null) return ''
  return String(value)
}

export function fieldLabel(field: FormField, required: boolean): HTMLElement {
  const label = el('label', 'kdf-label')
  label.htmlFor = `kdf-${field.key}`
  label.appendChild(document.createTextNode(field.label))
  if (required) label.appendChild(el('span', 'kdf-required', '*'))
  return label
}

export function withFieldChrome(ctx: FieldRenderContext, control: HTMLElement): HTMLElement {
  const wrapper = el('div', `kdf-field kdf-col-${colSpan(ctx.field)}`)
  wrapper.dataset.kdfField = ctx.field.key
  wrapper.appendChild(fieldLabel(ctx.field, ctx.state.required))
  wrapper.appendChild(control)
  if (ctx.field.helpText) {
    wrapper.appendChild(el('p', 'kdf-help', ctx.field.helpText))
  }
  if (ctx.error) wrapper.appendChild(el('p', 'kdf-error', ctx.error))
  return wrapper
}

export function markInvalid(input: HTMLElement, ctx: FieldRenderContext): void {
  if (ctx.error) input.setAttribute('aria-invalid', 'true')
  else input.removeAttribute('aria-invalid')
  input.dataset.kdfKey = ctx.field.key
  if (input instanceof HTMLInputElement || input instanceof HTMLTextAreaElement) {
    input.disabled = ctx.state.disabled
    input.required = ctx.state.required
  }
}
