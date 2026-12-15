import { applyCalculatedFields } from './expression'
import { normalizeSchema } from './id'
import { evaluateFieldStates } from './logic-engine'
import type { FieldValue, FormSchema, FormSchemaInput, FormStoreState, FormValues } from './types'
import { validateForm, validatePage } from './validation'

export type FormStoreListener = (state: FormStoreState) => void

export interface FormStore {
  getState: () => FormStoreState
  subscribe: (listener: FormStoreListener) => () => void
  setValue: (key: string, value: FieldValue) => void
  setValues: (patch: FormValues) => void
  addRepeaterRow: (key: string) => void
  removeRepeaterRow: (key: string, index: number) => void
  updateRepeaterRow: (key: string, index: number, subKey: string, value: unknown) => void
  nextPage: () => boolean
  prevPage: () => void
  goToPage: (index: number) => void
  validateCurrentPage: () => boolean
  submit: (onSubmit?: (values: FormValues) => Promise<void> | void) => Promise<boolean>
  reset: () => void
  updateSchema: (schema: FormSchemaInput | FormSchema) => void
}

function schemaKeys(schema: FormSchema): Set<string> {
  const keys = new Set<string>()
  for (const page of schema.pages) {
    for (const field of page.fields) keys.add(field.key)
  }
  return keys
}

function pickSchemaValues(schema: FormSchema, values: FormValues): FormValues {
  const allowed = schemaKeys(schema)
  const picked: FormValues = {}
  for (const [key, value] of Object.entries(values)) {
    if (allowed.has(key)) picked[key] = value
  }
  return picked
}

function pickRecord<T>(record: Record<string, T>, keys: Set<string>): Record<string, T> {
  const picked: Record<string, T> = {}
  for (const [key, value] of Object.entries(record)) {
    if (keys.has(key)) picked[key] = value
  }
  return picked
}

function buildInitialValues(schema: FormSchema, provided?: FormValues): FormValues {
  const base: FormValues = {}
  for (const page of schema.pages) {
    for (const field of page.fields) {
      if (field.defaultValue !== undefined) {
        base[field.key] = field.defaultValue
      } else if (field.type === 'checkbox') {
        base[field.key] = []
      } else if (field.type === 'switch') {
        base[field.key] = false
      } else if (field.type === 'repeater') {
        base[field.key] = [{}]
      }
    }
  }
  if (provided) {
    const picked = pickSchemaValues(schema, provided)
    for (const [key, value] of Object.entries(picked)) base[key] = value
  }
  return applyCalculatedFields(schema, base)
}

function schemaFingerprint(schema: FormSchema): string {
  const { id: _id, ...rest } = schema
  void _id
  return JSON.stringify(rest)
}

export function createFormStore(initialSchema: FormSchemaInput | FormSchema, initialValues?: FormValues): FormStore {
  const listeners = new Set<FormStoreListener>()
  const normalized = normalizeSchema(initialSchema)
  const initialSnapshot = initialValues ? { ...initialValues } : undefined
  const computedInitial = buildInitialValues(normalized, initialSnapshot)

  let state: FormStoreState = {
    schema: normalized,
    values: computedInitial,
    errors: {},
    touched: {},
    currentPageIndex: 0,
    fieldStates: evaluateFieldStates(normalized, computedInitial),
    isSubmitting: false,
    isSubmitted: false,
    submitError: null,
  }

  function emit(): void {
    for (const listener of listeners) listener(state)
  }

  function recompute(nextValues: FormValues, nextErrors?: Record<string, string>): void {
    const calculated = applyCalculatedFields(state.schema, nextValues)
    state = {
      ...state,
      values: calculated,
      fieldStates: evaluateFieldStates(state.schema, calculated),
      errors: nextErrors ?? state.errors,
    }
    emit()
  }

  return {
    getState: () => state,

    subscribe: (listener) => {
      listeners.add(listener)
      return () => {
        listeners.delete(listener)
      }
    },

    setValue: (key, value) => {
      const nextErrors = { ...state.errors }
      delete nextErrors[key]
      state = {
        ...state,
        touched: { ...state.touched, [key]: true },
        submitError: null,
      }
      recompute({ ...state.values, [key]: value }, nextErrors)
    },

    setValues: (patch) => {
      recompute({ ...state.values, ...patch })
    },

    addRepeaterRow: (key) => {
      const existing = Array.isArray(state.values[key]) ? [...(state.values[key] as Record<string, unknown>[])] : []
      existing.push({})
      recompute({ ...state.values, [key]: existing })
    },

    removeRepeaterRow: (key, index) => {
      const existing = Array.isArray(state.values[key]) ? [...(state.values[key] as Record<string, unknown>[])] : []
      existing.splice(index, 1)
      recompute({ ...state.values, [key]: existing })
    },

    updateRepeaterRow: (key, index, subKey, value) => {
      const existing = Array.isArray(state.values[key]) ? [...(state.values[key] as Record<string, unknown>[])] : []
      const row = { ...(existing[index] ?? {}), [subKey]: value }
      existing[index] = row
      recompute({ ...state.values, [key]: existing })
    },

    validateCurrentPage: () => {
      const result = validatePage(state.schema, state.currentPageIndex, state.values)
      state = { ...state, errors: result.errors }
      emit()
      return result.valid
    },

    nextPage: () => {
      const result = validatePage(state.schema, state.currentPageIndex, state.values)
      if (!result.valid) {
        state = { ...state, errors: result.errors }
        emit()
        return false
      }
      if (state.currentPageIndex < state.schema.pages.length - 1) {
        state = { ...state, currentPageIndex: state.currentPageIndex + 1, errors: {} }
        emit()
      }
      return true
    },

    prevPage: () => {
      if (state.currentPageIndex > 0) {
        state = { ...state, currentPageIndex: state.currentPageIndex - 1, errors: {} }
        emit()
      }
    },

    goToPage: (index) => {
      if (index >= 0 && index < state.schema.pages.length) {
        state = { ...state, currentPageIndex: index, errors: {} }
        emit()
      }
    },

    submit: async (onSubmit) => {
      const result = validateForm(state.schema, state.values)
      if (!result.valid) {
        const firstErrPage = state.schema.pages.findIndex((p) => p.fields.some((f) => Boolean(result.errors[f.key])))
        state = {
          ...state,
          errors: result.errors,
          currentPageIndex: firstErrPage >= 0 ? firstErrPage : state.currentPageIndex,
        }
        emit()
        return false
      }

      state = { ...state, isSubmitting: true, submitError: null }
      emit()

      try {
        const cleanPayload: FormValues = {}
        for (const [k, val] of Object.entries(state.values)) {
          const fieldState = state.fieldStates[k]
          if (!fieldState || fieldState.visible) cleanPayload[k] = val
        }
        await onSubmit?.(cleanPayload)
        state = { ...state, isSubmitting: false, isSubmitted: true, errors: {} }
        emit()
        return true
      } catch (err) {
        state = {
          ...state,
          isSubmitting: false,
          submitError: err instanceof Error ? err.message : 'Gagal mengirim formulir',
        }
        emit()
        return false
      }
    },

    reset: () => {
      const fresh = buildInitialValues(state.schema, initialSnapshot)
      state = {
        ...state,
        values: fresh,
        errors: {},
        touched: {},
        currentPageIndex: 0,
        fieldStates: evaluateFieldStates(state.schema, fresh),
        isSubmitting: false,
        isSubmitted: false,
        submitError: null,
      }
      emit()
    },

    updateSchema: (schema) => {
      const nextSchema = normalizeSchema(schema)
      if (schemaFingerprint(nextSchema) === schemaFingerprint(state.schema)) {
        return
      }
      const nextPage = Math.min(state.currentPageIndex, Math.max(0, nextSchema.pages.length - 1))
      const nextValues = buildInitialValues(nextSchema, state.values)
      const keys = schemaKeys(nextSchema)
      state = {
        ...state,
        schema: nextSchema,
        currentPageIndex: nextPage,
        values: nextValues,
        errors: pickRecord(state.errors, keys),
        touched: pickRecord(state.touched, keys),
        fieldStates: evaluateFieldStates(nextSchema, nextValues),
        isSubmitted: false,
        submitError: null,
      }
      emit()
    },
  }
}
