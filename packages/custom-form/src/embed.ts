import { mountForm, type FormRendererHandle } from './dom-renderer'
import { KDF_RESIZE_MESSAGE } from './iframe'
import type { FormSchema, FormSchemaInput, FormValues } from './types'

const HTMLElementBase = (typeof HTMLElement === 'undefined' ? class {} : HTMLElement) as unknown as typeof HTMLElement

export class KedataFormElement extends HTMLElementBase {
  static observedAttributes = ['schema']
  private shadow: ShadowRoot | null = null
  private host: HTMLDivElement | null = null
  private handle: FormRendererHandle | null = null
  private resizeObserver: ResizeObserver | null = null
  private formSchema: FormSchemaInput | FormSchema | null = null
  targetOrigin = '*'

  get schema(): FormSchemaInput | FormSchema | null {
    return this.formSchema
  }

  set schema(value: FormSchemaInput | FormSchema | null) {
    this.formSchema = value
    this.sync()
  }

  connectedCallback(): void {
    if (!this.shadow) {
      this.shadow = this.attachShadow({ mode: 'open' })
      this.host = document.createElement('div')
      this.shadow.appendChild(this.host)
    }
    this.readAttributeSchema()
    this.sync()
    this.resizeObserver = new ResizeObserver(() => this.postHeight())
    if (this.host) this.resizeObserver.observe(this.host)
  }

  disconnectedCallback(): void {
    this.handle?.destroy()
    this.handle = null
    this.resizeObserver?.disconnect()
    this.resizeObserver = null
  }

  attributeChangedCallback(name: string, _oldValue: string | null, value: string | null): void {
    if (name !== 'schema') return
    if (!value) {
      this.formSchema = null
      this.sync()
      return
    }
    try {
      this.formSchema = JSON.parse(value) as FormSchema
    } catch {
      this.formSchema = null
    }
    this.sync()
  }

  private readAttributeSchema(): void {
    const attr = this.getAttribute('schema')
    if (!attr || this.formSchema) return
    try {
      this.formSchema = JSON.parse(attr) as FormSchema
    } catch {
      this.formSchema = null
    }
  }

  private sync(): void {
    if (!this.host || !this.isConnected) return
    if (!this.formSchema) {
      this.handle?.destroy()
      this.handle = null
      return
    }
    if (this.handle) {
      this.handle.updateSchema(this.formSchema)
      return
    }
    this.handle = mountForm(this.host, {
      schema: this.formSchema,
      onSubmit: (values) => this.emitSubmit(values),
    })
    this.postHeight()
  }

  private emitSubmit(values: FormValues): void {
    this.dispatchEvent(
      new CustomEvent('kdf:submit', {
        detail: values,
        bubbles: true,
        composed: true,
      }),
    )
    if (window.parent !== window) {
      window.parent.postMessage({ type: 'kdf:submit', values }, this.targetOrigin)
    }
  }

  private postHeight(): void {
    if (!this.host || window.parent === window) return
    const height = Math.ceil(this.host.getBoundingClientRect().height)
    if (height > 0) {
      window.parent.postMessage({ type: KDF_RESIZE_MESSAGE, height }, this.targetOrigin)
    }
  }
}

export function defineKedataForm(tagName = 'kedata-form'): void {
  if (typeof customElements === 'undefined') return
  if (!customElements.get(tagName)) {
    customElements.define(tagName, KedataFormElement)
  }
}
