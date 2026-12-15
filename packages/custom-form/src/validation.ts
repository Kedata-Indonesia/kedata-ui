import { evaluateFieldStates } from './logic-engine'
import type { EffectiveFieldState, FormField, FormSchema, FormValues, ValidationResult } from './types'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const PHONE_RE = /^[+]?[\d\s()-]{7,20}$/

function isEmptyValue(value: unknown): boolean {
  if (value === undefined || value === null || value === '') return true
  if (Array.isArray(value)) return value.length === 0
  if (typeof value === 'object') return Object.keys(value).length === 0
  return false
}

function validateNumber(field: FormField, raw: unknown, required: boolean): string | null {
  if (isEmptyValue(raw)) return required ? `${field.label} wajib diisi` : null
  const num = Number(raw)
  if (!Number.isFinite(num)) return `${field.label} harus berupa angka`
  const v = field.validation ?? {}
  if (v.min !== undefined && num < v.min) return `Minimal ${v.min}`
  if (v.max !== undefined && num > v.max) return `Maksimal ${v.max}`
  return null
}

function validateString(field: FormField, raw: unknown, required: boolean): string | null {
  const value = raw === undefined || raw === null ? '' : String(raw)
  if (value === '') return required ? `${field.label} wajib diisi` : null
  if (field.type === 'email' && !EMAIL_RE.test(value)) return 'Format email tidak valid'
  if (field.type === 'url') {
    try {
      const url = new URL(value)
      if (url.protocol !== 'http:' && url.protocol !== 'https:') {
        return 'Format URL harus diawali http:// atau https://'
      }
    } catch {
      return 'Format URL harus diawali http:// atau https://'
    }
  }
  if (field.type === 'phone' && !PHONE_RE.test(value)) return 'Nomor telepon tidak valid'
  const v = field.validation ?? {}
  if (v.minLength !== undefined && value.length < v.minLength) {
    return `Minimal ${v.minLength} karakter`
  }
  if (v.maxLength !== undefined && value.length > v.maxLength) {
    return `Maksimal ${v.maxLength} karakter`
  }
  if (v.pattern) {
    try {
      if (!new RegExp(v.pattern).test(value)) {
        return v.patternMessage ?? `${field.label} tidak sesuai pola`
      }
    } catch {
      // Malformed author-supplied regex must not crash the renderer.
    }
  }
  return null
}

export function validateField(field: FormField, raw: unknown, required: boolean): string | null {
  if (field.type === 'heading' || field.type === 'divider') return null
  const val = raw

  switch (field.type) {
    case 'number':
    case 'rating':
    case 'scale':
    case 'calculated':
      return validateNumber(field, val, required)
    case 'switch':
      if (required && val !== true) return `${field.label} wajib dicentang`
      return null
    case 'checkbox':
      if (required && (!Array.isArray(val) || val.length === 0)) {
        return `Pilih minimal 1 opsi pada ${field.label}`
      }
      return null
    case 'file': {
      if (required && (!Array.isArray(val) || val.length === 0)) {
        return `${field.label} wajib diunggah`
      }
      const v = field.validation ?? {}
      const limitBytes = v.maxFileSizeMb === undefined ? null : v.maxFileSizeMb * 1024 * 1024
      const files = Array.isArray(val) ? (val as { name?: unknown; size?: unknown; contentType?: unknown }[]) : []
      for (const file of files) {
        const contentType = typeof file?.contentType === 'string' ? file.contentType : ''
        if (limitBytes !== null && typeof file?.size === 'number' && file.size > limitBytes) {
          return `Ukuran file pada ${field.label} maksimal ${v.maxFileSizeMb}MB`
        }
        if (v.accept && v.accept.length > 0 && contentType) {
          const ok = v.accept.some(
            (pattern) =>
              pattern === contentType || (pattern.endsWith('/*') && contentType.startsWith(pattern.slice(0, -1))),
          )
          if (!ok) return `Tipe file pada ${field.label} tidak didukung`
        }
      }
      return null
    }
    case 'repeater':
      if (required && (!Array.isArray(val) || val.length === 0)) {
        return `${field.label} minimal memiliki 1 baris`
      }
      return null
    case 'matrix': {
      if (!required) return null
      const record = val && typeof val === 'object' && !Array.isArray(val) ? (val as Record<string, string>) : {}
      const rows = field.matrixRows ?? []
      if (rows.length === 0) return Object.keys(record).length > 0 ? null : `${field.label} wajib diisi`
      const missing = rows.some((row) => !record[row.id])
      return missing ? `Lengkapi semua baris pada ${field.label}` : null
    }
    default:
      return validateString(field, val, required)
  }
}

export function validateFields(
  fields: FormField[],
  values: FormValues,
  states: Record<string, EffectiveFieldState>,
): ValidationResult {
  const errors: Record<string, string> = {}

  for (const field of fields) {
    if (field.type === 'heading' || field.type === 'divider') continue
    const state = states[field.key] ?? {
      visible: true,
      disabled: false,
      required: Boolean(field.validation?.required),
    }
    if (!state.visible || state.disabled) continue
    const error = validateField(field, values[field.key], state.required)
    if (error) errors[field.key] = error
  }

  return { valid: Object.keys(errors).length === 0, errors }
}

export function validatePage(schema: FormSchema, pageIndex: number, values: FormValues): ValidationResult {
  const page = schema.pages[pageIndex]
  if (!page) return { valid: true, errors: {} }
  const states = evaluateFieldStates(schema, values)
  return validateFields(page.fields, values, states)
}

export function validateForm(schema: FormSchema, values: FormValues): ValidationResult {
  const states = evaluateFieldStates(schema, values)
  const allFields = schema.pages.flatMap((page) => page.fields)
  return validateFields(allFields, values, states)
}
