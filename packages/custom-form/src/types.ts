export type FieldType =
  | 'text'
  | 'textarea'
  | 'number'
  | 'email'
  | 'phone'
  | 'url'
  | 'date'
  | 'time'
  | 'select'
  | 'radio'
  | 'checkbox'
  | 'switch'
  | 'heading'
  | 'divider'
  | 'rating'
  | 'scale'
  | 'signature'
  | 'file'
  | 'repeater'
  | 'matrix'
  | 'calculated'

export type FieldColSpan = 3 | 4 | 6 | 12

export interface FieldOption {
  label: string
  value: string
}

export interface MatrixRow {
  id: string
  label: string
}

export interface MatrixColumn {
  id: string
  label: string
  value: string
}

export interface FieldValidation {
  required?: boolean
  minLength?: number
  maxLength?: number
  min?: number
  max?: number
  pattern?: string
  patternMessage?: string
  maxFileSizeMb?: number
  accept?: string[]
}

export interface UploadedFileMeta {
  id: string
  key: string
  url: string
  name: string
  size: number
  contentType: string
}

export type FieldValue =
  | string
  | number
  | boolean
  | string[]
  | Record<string, string>
  | UploadedFileMeta[]
  | Record<string, unknown>[]
  | null
  | undefined

export type FormValues = Record<string, FieldValue>

export interface FormField {
  id: string
  key: string
  type: FieldType
  label: string
  placeholder?: string
  helpText?: string
  colSpan?: FieldColSpan
  defaultValue?: FieldValue
  hiddenByDefault?: boolean
  disabledByDefault?: boolean
  validation?: FieldValidation
  options?: FieldOption[]
  matrixRows?: MatrixRow[]
  matrixColumns?: MatrixColumn[]
  subFields?: FormField[]
  formula?: string
  maxRating?: number
  scaleMin?: number
  scaleMax?: number
  scaleMinLabel?: string
  scaleMaxLabel?: string
  multiple?: boolean
}

export interface FormPage {
  id: string
  title: string
  description?: string
  fields: FormField[]
}

export type LogicOperator = 'equals' | 'not_equals' | 'contains' | 'gt' | 'lt' | 'is_empty' | 'is_not_empty'

export interface LogicCondition {
  fieldKey: string
  operator: LogicOperator
  value?: string | number | boolean
}

export type LogicActionType = 'show' | 'hide' | 'enable' | 'disable' | 'require' | 'unrequire'

export interface LogicAction {
  type: LogicActionType
  targetFieldKey: string
}

export interface LogicRule {
  id: string
  name: string
  match: 'all' | 'any'
  conditions: LogicCondition[]
  actions: LogicAction[]
}

export type ThemePreset = 'zinc' | 'slate' | 'blue' | 'emerald' | 'rose'

export interface ThemeConfig {
  preset: ThemePreset
  mode: 'light' | 'dark'
  radius?: string
}

export interface FormSettings {
  submitLabel?: string
  successMessage?: string
  showProgressBar?: boolean
}

export interface FormSchema {
  id: string
  title: string
  description?: string
  pages: FormPage[]
  rules: LogicRule[]
  theme: ThemeConfig
  settings: FormSettings
}

export type FormSchemaInput = Partial<Omit<FormSchema, 'pages'>> & {
  pages: FormPage[]
}

export interface EffectiveFieldState {
  visible: boolean
  disabled: boolean
  required: boolean
}

export interface ValidationResult {
  valid: boolean
  errors: Record<string, string>
}

export interface FormStoreState {
  schema: FormSchema
  values: FormValues
  errors: Record<string, string>
  touched: Record<string, boolean>
  currentPageIndex: number
  fieldStates: Record<string, EffectiveFieldState>
  isSubmitting: boolean
  isSubmitted: boolean
  submitError: string | null
}
