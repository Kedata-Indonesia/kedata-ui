import type {
  FieldType,
  FormField,
  FormPage,
  FormSchemaInput,
  LogicActionType,
  LogicOperator,
  LogicRule,
} from './form-core'

export interface FieldTypeMeta {
  type: FieldType
  label: string
}

export type FormTemplateId = 'progress' | 'plain' | 'steps'

export const FORM_TEMPLATES: Array<{ id: FormTemplateId; label: string }> = [
  { id: 'progress', label: 'Progress Field' },
  { id: 'plain', label: 'Tanpa Progress' },
  { id: 'steps', label: 'Step by Step' },
]

export function templateOf(schema: FormSchemaInput): FormTemplateId {
  if (schema.pages.length > 1) return 'steps'
  return schema.settings?.showProgressBar === false ? 'plain' : 'progress'
}

export function applyTemplate(schema: FormSchemaInput, template: FormTemplateId): FormSchemaInput {
  const fields = schema.pages.flatMap((page) => page.fields)
  const firstPage = schema.pages[0]
  const baseId = firstPage?.id ?? makeId('page')
  const firstTitle = firstPage?.title || 'Halaman 1'

  if (template === 'steps') {
    const pages =
      schema.pages.length > 1
        ? schema.pages
        : [
            { id: baseId, title: firstTitle, fields: fields.slice(0, Math.max(1, Math.ceil(fields.length / 2))) },
            { id: makeId('page'), title: 'Halaman 2', fields: fields.slice(Math.max(1, Math.ceil(fields.length / 2))) },
          ]
    return {
      ...schema,
      pages,
      settings: { ...schema.settings, showProgressBar: true },
    }
  }

  return {
    ...schema,
    pages: [{ id: baseId, title: firstTitle, fields }],
    settings: { ...schema.settings, showProgressBar: template !== 'plain' },
  }
}

export const FIELD_TYPES: FieldTypeMeta[] = [
  { type: 'text', label: 'Text' },
  { type: 'textarea', label: 'Textarea' },
  { type: 'number', label: 'Number' },
  { type: 'email', label: 'Email' },
  { type: 'phone', label: 'Phone' },
  { type: 'url', label: 'URL' },
  { type: 'date', label: 'Date' },
  { type: 'time', label: 'Time' },
  { type: 'select', label: 'Select' },
  { type: 'radio', label: 'Radio' },
  { type: 'checkbox', label: 'Checkbox' },
  { type: 'switch', label: 'Switch' },
  { type: 'heading', label: 'Heading' },
  { type: 'divider', label: 'Divider' },
  { type: 'rating', label: 'Rating' },
  { type: 'scale', label: 'Scale' },
  { type: 'signature', label: 'Signature' },
  { type: 'file', label: 'File' },
  { type: 'repeater', label: 'Repeater' },
  { type: 'matrix', label: 'Matrix' },
  { type: 'calculated', label: 'Calculated' },
]

export const OPTION_TYPES: FieldType[] = ['select', 'radio', 'checkbox']
export const OPTION_OPERATORS: LogicOperator[] = [
  'equals',
  'not_equals',
  'contains',
  'gt',
  'lt',
  'is_empty',
  'is_not_empty',
]
export const ACTION_TYPES: LogicActionType[] = ['show', 'hide', 'enable', 'disable', 'require', 'unrequire']

function makeId(prefix: string): string {
  return `${prefix}_${Math.random().toString(36).slice(2, 10)}`
}

export function allKeys(schema: FormSchemaInput): Set<string> {
  const keys = new Set<string>()
  for (const page of schema.pages) {
    for (const field of page.fields) keys.add(field.key)
  }
  return keys
}

function uniqueKey(schema: FormSchemaInput, base: string): string {
  const keys = allKeys(schema)
  if (!keys.has(base)) return base
  let n = 2
  while (keys.has(`${base}${n}`)) n += 1
  return `${base}${n}`
}

function defaultOptions() {
  return [
    { label: 'Opsi 1', value: 'opsi_1' },
    { label: 'Opsi 2', value: 'opsi_2' },
  ]
}

export function createField(schema: FormSchemaInput, type: FieldType): FormField {
  const label = FIELD_TYPES.find((item) => item.type === type)?.label ?? type
  const key = uniqueKey(schema, type)
  const field: FormField = { id: makeId('field'), key, type, label }
  if (OPTION_TYPES.includes(type)) field.options = defaultOptions()
  if (type === 'select' || type === 'radio') field.options = defaultOptions()
  if (type === 'repeater') {
    field.subFields = [
      { id: makeId('sub'), key: 'name', type: 'text', label: 'Nama' },
      { id: makeId('sub'), key: 'qty', type: 'number', label: 'Qty' },
    ]
  }
  if (type === 'matrix') {
    field.matrixRows = [
      { id: 'r1', label: 'Baris 1' },
      { id: 'r2', label: 'Baris 2' },
    ]
    field.matrixColumns = [
      { id: 'c1', label: 'Ya', value: 'ya' },
      { id: 'c2', label: 'Tidak', value: 'tidak' },
    ]
  }
  if (type === 'rating') field.maxRating = 5
  if (type === 'scale') {
    field.scaleMin = 1
    field.scaleMax = 5
  }
  if (type === 'calculated') field.formula = '0'
  return field
}

export function createPage(schema: FormSchemaInput): FormPage {
  return {
    id: makeId('page'),
    title: `Halaman ${schema.pages.length + 1}`,
    fields: [],
  }
}

function mapPage(schema: FormSchemaInput, pageIndex: number, fn: (page: FormPage) => FormPage): FormSchemaInput {
  return {
    ...schema,
    pages: schema.pages.map((page, index) => (index === pageIndex ? fn(page) : page)),
  }
}

export function addField(
  schema: FormSchemaInput,
  pageIndex: number,
  type: FieldType,
): { schema: FormSchemaInput; fieldId: string } {
  const field = createField(schema, type)
  const next = mapPage(schema, pageIndex, (page) => ({
    ...page,
    fields: [...page.fields, field],
  }))
  return { schema: next, fieldId: field.id }
}

export function updateField(
  schema: FormSchemaInput,
  pageIndex: number,
  fieldId: string,
  patch: Partial<FormField>,
): FormSchemaInput {
  return mapPage(schema, pageIndex, (page) => ({
    ...page,
    fields: page.fields.map((field) => (field.id === fieldId ? { ...field, ...patch } : field)),
  }))
}

export function removeField(schema: FormSchemaInput, pageIndex: number, fieldId: string): FormSchemaInput {
  return mapPage(schema, pageIndex, (page) => ({
    ...page,
    fields: page.fields.filter((field) => field.id !== fieldId),
  }))
}

export function moveField(
  schema: FormSchemaInput,
  pageIndex: number,
  fieldId: string,
  direction: -1 | 1,
): FormSchemaInput {
  return mapPage(schema, pageIndex, (page) => {
    const index = page.fields.findIndex((field) => field.id === fieldId)
    const target = index + direction
    if (index < 0 || target < 0 || target >= page.fields.length) return page
    const fields = [...page.fields]
    const [item] = fields.splice(index, 1)
    if (!item) return page
    fields.splice(target, 0, item)
    return { ...page, fields }
  })
}

export function updatePage(schema: FormSchemaInput, pageIndex: number, patch: Partial<FormPage>): FormSchemaInput {
  return mapPage(schema, pageIndex, (page) => ({ ...page, ...patch }))
}

export function removePage(schema: FormSchemaInput, pageIndex: number): FormSchemaInput {
  if (schema.pages.length <= 1) return schema
  return { ...schema, pages: schema.pages.filter((_, index) => index !== pageIndex) }
}

export function createRule(schema: FormSchemaInput): LogicRule {
  const first = schema.pages.flatMap((page) => page.fields)[0]
  const second = schema.pages.flatMap((page) => page.fields)[1] ?? first
  return {
    id: makeId('rule'),
    name: 'Aturan baru',
    match: 'all',
    conditions: [{ fieldKey: first?.key ?? '', operator: 'equals', value: '' }],
    actions: [{ type: 'show', targetFieldKey: second?.key ?? '' }],
  }
}

export function updateRule(schema: FormSchemaInput, ruleId: string, patch: Partial<LogicRule>): FormSchemaInput {
  return {
    ...schema,
    rules: (schema.rules ?? []).map((rule) => (rule.id === ruleId ? { ...rule, ...patch } : rule)),
  }
}

export function removeRule(schema: FormSchemaInput, ruleId: string): FormSchemaInput {
  return { ...schema, rules: (schema.rules ?? []).filter((rule) => rule.id !== ruleId) }
}
