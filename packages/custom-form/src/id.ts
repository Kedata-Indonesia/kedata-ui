import type { FormSchema, FormSchemaInput } from './types'

export function generateId(): string {
  const cryptoObj = typeof globalThis !== 'undefined' ? globalThis.crypto : undefined
  if (cryptoObj && typeof cryptoObj.randomUUID === 'function') {
    return cryptoObj.randomUUID()
  }
  if (cryptoObj && typeof cryptoObj.getRandomValues === 'function') {
    const bytes = new Uint8Array(16)
    cryptoObj.getRandomValues(bytes)
    bytes[6] = ((bytes[6] ?? 0) & 0x0f) | 0x40
    bytes[8] = ((bytes[8] ?? 0) & 0x3f) | 0x80
    const hex = Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('')
    return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`
  }
  return `kdf_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`
}

export function normalizeSchema(input: FormSchemaInput): FormSchema {
  const pages = Array.isArray(input.pages) ? input.pages : []
  return {
    id: input.id ?? generateId(),
    title: input.title ?? 'Formulir',
    description: input.description,
    pages: pages.map((page) => ({
      ...page,
      fields: Array.isArray(page.fields) ? page.fields : [],
    })),
    rules: Array.isArray(input.rules) ? input.rules : [],
    theme: {
      preset: input.theme?.preset ?? 'zinc',
      mode: input.theme?.mode ?? 'light',
      radius: input.theme?.radius,
    },
    settings: input.settings ?? {},
  }
}
