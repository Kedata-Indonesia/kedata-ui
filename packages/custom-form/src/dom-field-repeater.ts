import { el, toInputString, withFieldChrome, type FieldRenderContext } from './dom-utils'
import type { FormField } from './types'

function renderSimpleSubField(
  field: FormField,
  value: unknown,
  disabled: boolean,
  onValue: (value: unknown) => void,
  inputId: string,
  focusKey: string,
): HTMLElement {
  const row = el('div', 'kdf-field')
  const label = el('label', 'kdf-label', field.label)
  label.htmlFor = inputId
  row.appendChild(label)

  if (field.type === 'select') {
    const select = el('select', 'kdf-select')
    select.id = inputId
    select.dataset.kdfKey = focusKey
    select.disabled = disabled
    const empty = el('option', undefined, field.placeholder ?? 'Pilih...')
    empty.value = ''
    select.appendChild(empty)
    for (const opt of field.options ?? []) {
      const option = el('option', undefined, opt.label)
      option.value = opt.value
      select.appendChild(option)
    }
    select.value = toInputString(value)
    select.addEventListener('change', () => onValue(select.value))
    row.appendChild(select)
    return row
  }

  if (field.type === 'checkbox' || field.type === 'switch') {
    const input = el('input')
    input.type = 'checkbox'
    input.id = inputId
    input.dataset.kdfKey = focusKey
    input.disabled = disabled
    input.checked = field.type === 'switch' ? value === true : Boolean(value)
    input.addEventListener('change', () => onValue(input.checked))
    row.appendChild(input)
    return row
  }

  const input = el('input', 'kdf-input')
  input.id = inputId
  input.dataset.kdfKey = focusKey
  input.disabled = disabled
  input.type =
    field.type === 'number' || field.type === 'rating' || field.type === 'scale'
      ? 'number'
      : field.type === 'date'
        ? 'date'
        : 'text'
  input.value = toInputString(value)
  input.addEventListener('input', () => onValue(input.value))
  row.appendChild(input)
  return row
}

export function renderRepeater(ctx: FieldRenderContext): HTMLElement {
  const { field, state, store } = ctx
  const list = el('div', 'kdf-repeater-list')
  const rows = Array.isArray(ctx.value) ? (ctx.value as Record<string, unknown>[]) : []
  const subFields = field.subFields ?? []

  rows.forEach((rowValue, index) => {
    const row = el('div', 'kdf-repeater-row')
    const head = el('div', 'kdf-repeater-row-head')
    head.appendChild(el('span', undefined, `Baris ${index + 1}`))
    const remove = el('button', 'kdf-btn kdf-btn-ghost', 'Hapus')
    remove.type = 'button'
    remove.disabled = state.disabled
    remove.addEventListener('click', () => store.removeRepeaterRow(field.key, index))
    head.appendChild(remove)
    row.appendChild(head)
    for (const sub of subFields) {
      const inputId = `kdf-sub-${field.key}-${index}-${sub.key}`
      const focusKey = `${field.key}::${index}::${sub.key}`
      row.appendChild(
        renderSimpleSubField(
          sub,
          rowValue?.[sub.key],
          state.disabled,
          (value) => store.updateRepeaterRow(field.key, index, sub.key, value),
          inputId,
          focusKey,
        ),
      )
    }
    list.appendChild(row)
  })

  const add = el('button', 'kdf-btn kdf-btn-outline', '+ Tambah baris')
  add.type = 'button'
  add.disabled = state.disabled
  add.addEventListener('click', () => store.addRepeaterRow(field.key))
  list.appendChild(add)
  const wrapper = withFieldChrome(ctx, list)
  return wrapper
}

export function renderMatrix(ctx: FieldRenderContext): HTMLElement {
  const { field, state, store } = ctx
  const record =
    ctx.value && typeof ctx.value === 'object' && !Array.isArray(ctx.value) ? (ctx.value as Record<string, string>) : {}
  const rows = field.matrixRows ?? []
  const columns = field.matrixColumns ?? []
  const wrap = el('div', 'kdf-matrix-wrap')
  const table = el('table', 'kdf-matrix-table')
  const thead = el('thead')
  const headRow = el('tr')
  headRow.appendChild(el('th', undefined, field.label))
  for (const col of columns) headRow.appendChild(el('th', undefined, col.label))
  thead.appendChild(headRow)
  table.appendChild(thead)

  const tbody = el('tbody')
  for (const row of rows) {
    const tr = el('tr')
    tr.appendChild(el('td', undefined, row.label))
    for (const col of columns) {
      const td = el('td')
      const input = el('input')
      input.type = 'radio'
      input.name = `${field.key}-${row.id}`
      input.value = col.value
      input.disabled = state.disabled
      input.dataset.kdfKey = `${field.key}::${row.id}::${col.value}`
      input.checked = record[row.id] === col.value
      input.addEventListener('change', () => {
        store.setValue(field.key, { ...record, [row.id]: col.value })
      })
      td.appendChild(input)
      tr.appendChild(td)
    }
    tbody.appendChild(tr)
  }
  table.appendChild(tbody)
  wrap.appendChild(table)
  return withFieldChrome(ctx, wrap)
}
