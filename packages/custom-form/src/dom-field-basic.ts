import { el, markInvalid, toInputString, withFieldChrome, type FieldRenderContext } from './dom-utils'

const TEXT_TYPES: Record<string, string> = {
  text: 'text',
  number: 'number',
  email: 'email',
  phone: 'tel',
  url: 'url',
  date: 'date',
  time: 'time',
}

function renderTextLike(ctx: FieldRenderContext): HTMLElement {
  const { field, store } = ctx
  if (field.type === 'textarea') {
    const ta = el('textarea', 'kdf-textarea')
    ta.id = `kdf-${field.key}`
    ta.name = field.key
    ta.placeholder = field.placeholder ?? ''
    ta.value = toInputString(ctx.value)
    markInvalid(ta, ctx)
    ta.addEventListener('input', () => store.setValue(field.key, ta.value))
    return withFieldChrome(ctx, ta)
  }
  const input = el('input', 'kdf-input')
  input.type = TEXT_TYPES[field.type] ?? 'text'
  input.id = `kdf-${field.key}`
  input.name = field.key
  input.placeholder = field.placeholder ?? ''
  input.value = toInputString(ctx.value)
  markInvalid(input, ctx)
  if (field.type === 'number') {
    const v = field.validation ?? {}
    if (v.min !== undefined) input.min = String(v.min)
    if (v.max !== undefined) input.max = String(v.max)
  }
  input.addEventListener('input', () => store.setValue(field.key, input.value))
  return withFieldChrome(ctx, input)
}

function renderSelect(ctx: FieldRenderContext): HTMLElement {
  const { field, store } = ctx
  const select = el('select', 'kdf-select')
  select.id = `kdf-${field.key}`
  select.name = field.key
  markInvalid(select, ctx)
  const def = el('option', undefined, field.placeholder ?? 'Pilih opsi...')
  def.value = ''
  select.appendChild(def)
  for (const opt of field.options ?? []) {
    const option = el('option', undefined, opt.label)
    option.value = opt.value
    select.appendChild(option)
  }
  select.value = toInputString(ctx.value)
  select.addEventListener('change', () => store.setValue(field.key, select.value))
  return withFieldChrome(ctx, select)
}

function renderChoices(ctx: FieldRenderContext): HTMLElement {
  const { field, state, store } = ctx
  const list = el('div', 'kdf-choice-list')
  const selected = Array.isArray(ctx.value) ? ctx.value.map(String) : []
  for (const opt of field.options ?? []) {
    const item = el('label', 'kdf-choice-item')
    const input = el('input')
    input.type = field.type === 'radio' ? 'radio' : 'checkbox'
    input.name = field.key
    input.value = opt.value
    input.disabled = state.disabled
    input.dataset.kdfKey = `${field.key}::${opt.value}`
    input.checked = field.type === 'radio' ? ctx.value === opt.value : selected.includes(opt.value)
    input.addEventListener('change', () => {
      if (field.type === 'radio') {
        store.setValue(field.key, opt.value)
        return
      }
      const next = new Set(selected)
      if (input.checked) next.add(opt.value)
      else next.delete(opt.value)
      store.setValue(field.key, [...next])
    })
    item.append(input, document.createTextNode(opt.label))
    list.appendChild(item)
  }
  return withFieldChrome(ctx, list)
}

function renderSwitch(ctx: FieldRenderContext): HTMLElement {
  const { field, state, store } = ctx
  const checked = ctx.value === true
  const row = el('div', 'kdf-switch-row')
  row.appendChild(el('span', 'kdf-label', field.label))
  const btn = el('button', 'kdf-switch-btn')
  btn.type = 'button'
  btn.role = 'switch'
  btn.dataset.kdfKey = field.key
  btn.dataset.checked = String(checked)
  btn.ariaChecked = String(checked)
  btn.disabled = state.disabled
  btn.appendChild(el('span', 'kdf-switch-thumb'))
  btn.addEventListener('click', () => store.setValue(field.key, !checked))
  row.appendChild(btn)
  const wrapper = el('div', `kdf-field kdf-col-${field.colSpan ?? 12}`)
  wrapper.dataset.kdfField = field.key
  wrapper.appendChild(row)
  if (field.helpText) wrapper.appendChild(el('p', 'kdf-help', field.helpText))
  if (ctx.error) wrapper.appendChild(el('p', 'kdf-error', ctx.error))
  return wrapper
}

function renderRating(ctx: FieldRenderContext): HTMLElement {
  const { field, state, store } = ctx
  const row = el('div', 'kdf-rating-row')
  const max = field.maxRating ?? 5
  const current = Number(ctx.value)
  for (let score = 1; score <= max; score += 1) {
    const btn = el('button', 'kdf-rating-btn', `★ ${score}`)
    btn.type = 'button'
    btn.dataset.kdfKey = `${field.key}::${score}`
    btn.dataset.active = String(Number.isFinite(current) && score <= current)
    btn.disabled = state.disabled
    btn.setAttribute('aria-label', `${score} dari ${max}`)
    btn.addEventListener('click', () => store.setValue(field.key, score))
    row.appendChild(btn)
  }
  return withFieldChrome(ctx, row)
}

function renderScale(ctx: FieldRenderContext): HTMLElement {
  const { field, state, store } = ctx
  const row = el('div', 'kdf-scale-row')
  const min = field.scaleMin ?? 1
  const max = field.scaleMax ?? 5
  const current = Number(ctx.value)
  for (let score = min; score <= max; score += 1) {
    const btn = el('button', 'kdf-scale-btn', String(score))
    btn.type = 'button'
    btn.dataset.kdfKey = `${field.key}::${score}`
    btn.dataset.active = String(Number.isFinite(current) && score === current)
    btn.disabled = state.disabled
    btn.addEventListener('click', () => store.setValue(field.key, score))
    row.appendChild(btn)
  }
  if (field.scaleMinLabel) {
    row.prepend(el('span', 'kdf-help', field.scaleMinLabel))
  }
  if (field.scaleMaxLabel) {
    row.append(el('span', 'kdf-help', field.scaleMaxLabel))
  }
  return withFieldChrome(ctx, row)
}

function renderCalculated(ctx: FieldRenderContext): HTMLElement {
  const value = Number(ctx.value)
  const display = Number.isFinite(value) ? String(value) : '0'
  const box = el('div', 'kdf-calc-badge')
  box.dataset.kdfKey = ctx.field.key
  box.appendChild(el('span', undefined, ctx.field.label))
  box.appendChild(el('span', 'kdf-calc-value', display))
  const wrapper = el('div', `kdf-field kdf-col-${ctx.field.colSpan ?? 12}`)
  wrapper.dataset.kdfField = ctx.field.key
  wrapper.appendChild(box)
  return wrapper
}

export function renderBasicField(ctx: FieldRenderContext): HTMLElement | null {
  const { field } = ctx
  if (field.type === 'heading') {
    const block = el('div', `kdf-heading-block kdf-col-${field.colSpan ?? 12}`)
    block.appendChild(el('h3', undefined, field.label))
    if (field.helpText) block.appendChild(el('p', 'kdf-help', field.helpText))
    return block
  }
  if (field.type === 'divider') {
    return el('hr', `kdf-divider kdf-col-${field.colSpan ?? 12}`)
  }
  switch (field.type) {
    case 'textarea':
    case 'text':
    case 'number':
    case 'email':
    case 'phone':
    case 'url':
    case 'date':
    case 'time':
      return renderTextLike(ctx)
    case 'select':
      return renderSelect(ctx)
    case 'radio':
    case 'checkbox':
      return renderChoices(ctx)
    case 'switch':
      return renderSwitch(ctx)
    case 'rating':
      return renderRating(ctx)
    case 'scale':
      return renderScale(ctx)
    case 'calculated':
      return renderCalculated(ctx)
    default:
      return null
  }
}
