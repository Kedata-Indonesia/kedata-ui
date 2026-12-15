import type { EffectiveFieldState, FormSchema, FormValues, LogicCondition } from './types'

function isValueEmpty(val: unknown): boolean {
  if (val === undefined || val === null || val === '') return true
  if (Array.isArray(val)) return val.length === 0
  if (typeof val === 'object') return Object.keys(val).length === 0
  return false
}

function evaluateCondition(condition: LogicCondition, values: FormValues): boolean {
  const current = values[condition.fieldKey]

  switch (condition.operator) {
    case 'is_empty':
      return isValueEmpty(current)
    case 'is_not_empty':
      return !isValueEmpty(current)
    case 'equals':
      return String(current ?? '') === String(condition.value ?? '')
    case 'not_equals':
      return String(current ?? '') !== String(condition.value ?? '')
    case 'contains': {
      if (Array.isArray(current)) {
        return current.map(String).includes(String(condition.value ?? ''))
      }
      return String(current ?? '')
        .toLowerCase()
        .includes(String(condition.value ?? '').toLowerCase())
    }
    case 'gt': {
      const a = Number(current)
      const b = Number(condition.value)
      return Number.isFinite(a) && Number.isFinite(b) && a > b
    }
    case 'lt': {
      const a = Number(current)
      const b = Number(condition.value)
      return Number.isFinite(a) && Number.isFinite(b) && a < b
    }
    default:
      return false
  }
}

export function evaluateFieldStates(schema: FormSchema, values: FormValues): Record<string, EffectiveFieldState> {
  const states: Record<string, EffectiveFieldState> = {}

  for (const page of schema.pages) {
    for (const field of page.fields) {
      states[field.key] = {
        visible: !field.hiddenByDefault,
        disabled: Boolean(field.disabledByDefault),
        required: Boolean(field.validation?.required),
      }
    }
  }

  for (const rule of schema.rules) {
    if (rule.conditions.length === 0) continue
    const matched =
      rule.match === 'all'
        ? rule.conditions.every((cond) => evaluateCondition(cond, values))
        : rule.conditions.some((cond) => evaluateCondition(cond, values))

    if (!matched) continue

    for (const action of rule.actions) {
      const target = states[action.targetFieldKey]
      if (!target) continue

      switch (action.type) {
        case 'show':
          target.visible = true
          break
        case 'hide':
          target.visible = false
          break
        case 'enable':
          target.disabled = false
          break
        case 'disable':
          target.disabled = true
          break
        case 'require':
          target.required = true
          break
        case 'unrequire':
          target.required = false
          break
      }
    }
  }

  return states
}
