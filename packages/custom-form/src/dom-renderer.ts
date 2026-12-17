import { renderAdvancedField } from './dom-field-advanced'
import { renderBasicField } from './dom-field-basic'
import { el, type FieldRenderContext } from './dom-utils'
import { createFormStore, type FormStore } from './store'
import { FORM_STYLES } from './styles'
import type { FormField, FormSchema, FormSchemaInput, FormStoreState, FormValues } from './types'

const NON_INPUT_TYPES = new Set(['heading', 'divider', 'calculated'])

function hasValue(value: unknown): boolean {
  if (value === undefined || value === null) return false
  if (typeof value === 'string') return value.trim() !== ''
  if (typeof value === 'number') return Number.isFinite(value)
  if (typeof value === 'boolean') return value
  if (typeof File !== 'undefined' && value instanceof File) return true
  if (Array.isArray(value)) {
    return value.some((item) =>
      item && typeof item === 'object' ? Object.values(item).some(hasValue) : hasValue(item),
    )
  }
  if (typeof value === 'object') return Object.values(value).some(hasValue)
  return true
}

export interface MountFormOptions {
  schema: FormSchemaInput | FormSchema
  initialValues?: FormValues
  onSubmit?: (values: FormValues) => Promise<void> | void
  onChange?: (values: FormValues) => void
  onPageChange?: (pageIndex: number) => void
}

export interface FormRendererHandle {
  store: FormStore
  updateSchema: (schema: FormSchemaInput | FormSchema) => void
  destroy: () => void
}

function ensureStyles(container: HTMLElement | ShadowRoot): void {
  if (container.querySelector('style[data-kdf-styles]')) return
  const style = document.createElement('style')
  style.dataset.kdfStyles = 'true'
  style.textContent = FORM_STYLES
  container.appendChild(style)
}

function renderField(field: FormField, state: FormStoreState, store: FormStore): HTMLElement | null {
  const fieldState = state.fieldStates[field.key] ?? {
    visible: true,
    disabled: false,
    required: Boolean(field.validation?.required),
  }
  if (!fieldState.visible) return null
  const ctx: FieldRenderContext = {
    field,
    value: state.values[field.key],
    error: state.errors[field.key],
    state: fieldState,
    store,
    formState: state,
  }
  return renderBasicField(ctx) ?? renderAdvancedField(ctx)
}

function captureFocus(root: HTMLElement): {
  key?: string
  start?: number | null
  end?: number | null
} {
  const active = root.getRootNode() as Document | ShadowRoot
  const focused = active instanceof Document ? active.activeElement : (active as ShadowRoot).activeElement
  if (!(focused instanceof HTMLElement) || !root.contains(focused)) return {}
  const key = focused.dataset.kdfKey
  if (!key) return {}
  if (focused instanceof HTMLInputElement || focused instanceof HTMLTextAreaElement) {
    return { key, start: focused.selectionStart, end: focused.selectionEnd }
  }
  return { key }
}

function restoreFocus(root: HTMLElement, snapshot: ReturnType<typeof captureFocus>): void {
  if (!snapshot.key) return
  const candidates = root.querySelectorAll<HTMLElement>('[data-kdf-key]')
  const target = Array.from(candidates).find((node) => node.dataset.kdfKey === snapshot.key)
  if (!target) return
  target.focus({ preventScroll: true })
  if (target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement) {
    try {
      if (snapshot.start !== null && snapshot.start !== undefined) {
        target.setSelectionRange(snapshot.start, snapshot.end ?? snapshot.start)
      }
    } catch {
      // Selection is unsupported on number/date inputs; focus alone is enough.
    }
  }
}

export function mountForm(container: HTMLElement | ShadowRoot, options: MountFormOptions): FormRendererHandle {
  ensureStyles(container)
  const root = el('div', 'kdf-root')
  container.appendChild(root)
  const store = createFormStore(options.schema, options.initialValues)
  let lastValues = store.getState().values
  let lastPage = store.getState().currentPageIndex

  function render(): void {
    const state = store.getState()
    const focus = captureFocus(root)
    root.replaceChildren()
    root.dataset.kdfPreset = state.schema.theme.preset
    root.dataset.kdfTheme = state.schema.theme.mode
    if (state.schema.theme.radius) {
      root.style.setProperty('--kdf-radius', state.schema.theme.radius)
    }

    const card = el('div', 'kdf-card')
    const header = el('div', 'kdf-header')
    header.appendChild(el('h2', 'kdf-title', state.schema.title))
    if (state.schema.description) {
      header.appendChild(el('p', 'kdf-description', state.schema.description))
    }
    card.appendChild(header)

    if (state.isSubmitted) {
      const success = el('div', 'kdf-success-box')
      success.appendChild(
        el('p', undefined, state.schema.settings.successMessage ?? 'Terima kasih, formulir terkirim.'),
      )
      card.appendChild(success)
      root.appendChild(card)
      return
    }

    const pages = state.schema.pages
    const inputFields = pages
      .flatMap((page) => page.fields)
      .filter((field) => !NON_INPUT_TYPES.has(field.type) && state.fieldStates[field.key]?.visible !== false)
    if (inputFields.length > 0 && state.schema.settings.showProgressBar !== false) {
      const filled = inputFields.filter((field) => hasValue(state.values[field.key])).length
      const pct = Math.round((filled / inputFields.length) * 100)
      const progress = el('div', 'kdf-progress-wrap')
      const meta = el('div', 'kdf-progress-meta')
      meta.appendChild(el('span', undefined, `${filled} dari ${inputFields.length} field`))
      meta.appendChild(el('span', undefined, `${pct}%`))
      progress.appendChild(meta)
      const track = el('div', 'kdf-progress-track')
      track.setAttribute('role', 'progressbar')
      track.setAttribute('aria-valuemin', '0')
      track.setAttribute('aria-valuemax', '100')
      track.setAttribute('aria-valuenow', String(pct))
      const bar = el('div', 'kdf-progress-bar')
      bar.style.width = `${pct}%`
      track.appendChild(bar)
      progress.appendChild(track)
      card.appendChild(progress)
    }

    const page = pages[state.currentPageIndex]
    if (!page) {
      root.appendChild(card)
      return
    }
    if (pages.length > 1) {
      const pageHeader = el('div', 'kdf-header')
      pageHeader.appendChild(el('h3', 'kdf-title', page.title))
      if (page.description) {
        pageHeader.appendChild(el('p', 'kdf-description', page.description))
      }
      card.appendChild(pageHeader)
    }

    const grid = el('div', 'kdf-grid')
    for (const field of page.fields) {
      const node = renderField(field, state, store)
      if (node) grid.appendChild(node)
    }
    card.appendChild(grid)

    const actions = el('div', 'kdf-actions')
    if (state.currentPageIndex > 0) {
      const prev = el('button', 'kdf-btn kdf-btn-outline', 'Kembali')
      prev.type = 'button'
      prev.addEventListener('click', () => store.prevPage())
      actions.appendChild(prev)
    } else {
      actions.appendChild(el('span'))
    }
    const isLast = state.currentPageIndex >= pages.length - 1
    const primary = el(
      'button',
      'kdf-btn kdf-btn-primary',
      state.isSubmitting ? 'Mengirim...' : isLast ? (state.schema.settings.submitLabel ?? 'Kirim') : 'Lanjut',
    )
    primary.type = 'button'
    primary.disabled = state.isSubmitting
    primary.addEventListener('click', () => {
      if (!isLast) {
        store.nextPage()
        return
      }
      void store.submit(options.onSubmit)
    })
    actions.appendChild(primary)
    card.appendChild(actions)

    if (state.submitError) {
      card.appendChild(el('p', 'kdf-error', state.submitError))
    }

    root.appendChild(card)
    restoreFocus(root, focus)
  }

  const unsubscribe = store.subscribe((state) => {
    if (state.values !== lastValues) {
      lastValues = state.values
      options.onChange?.(state.values)
    }
    if (state.currentPageIndex !== lastPage) {
      lastPage = state.currentPageIndex
      options.onPageChange?.(state.currentPageIndex)
    }
    render()
  })

  render()

  return {
    store,
    updateSchema: (schema) => store.updateSchema(schema),
    destroy: () => {
      unsubscribe()
      root.remove()
    },
  }
}
