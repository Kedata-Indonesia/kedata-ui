import { mountForm, type FormRendererHandle, type MountFormOptions } from './dom-renderer'
import { startIframeResizeReporter } from './iframe'
import type { FormSchema, FormSchemaInput } from './types'

export interface EmbedPageOptions extends Omit<MountFormOptions, 'schema'> {
  container?: HTMLElement | null
  schema?: FormSchemaInput | FormSchema
  targetOrigin?: string
  autoResize?: boolean
}

export function readSchemaFromLocation(): FormSchemaInput | FormSchema | null {
  if (typeof window === 'undefined') return null
  const raw = new URLSearchParams(window.location.search).get('schema')
  if (!raw) return null
  try {
    const parsed = JSON.parse(raw) as FormSchema
    if (!parsed || !Array.isArray(parsed.pages)) return null
    return parsed
  } catch {
    return null
  }
}

export function mountEmbedPage(options: EmbedPageOptions = {}): FormRendererHandle {
  const container = options.container ?? document.body
  if (!container) {
    throw new Error('Container embed tidak tersedia')
  }
  const schema = options.schema ?? readSchemaFromLocation()
  if (!schema) {
    throw new Error('Schema embed tidak ditemukan pada parameter ?schema=')
  }

  const handle = mountForm(container, {
    schema,
    initialValues: options.initialValues,
    onSubmit: options.onSubmit,
    onChange: options.onChange,
    onPageChange: options.onPageChange,
  })
  const stopResize =
    options.autoResize === false ? () => {} : startIframeResizeReporter({ targetOrigin: options.targetOrigin })

  return {
    store: handle.store,
    updateSchema: handle.updateSchema,
    destroy: () => {
      stopResize()
      handle.destroy()
    },
  }
}
