import type { FormField, FormSchema, FormValues } from './types'

type Token =
  | { type: 'number'; value: number }
  | { type: 'ident'; value: string }
  | { type: 'ref'; value: string }
  | { type: 'op'; value: '+' | '-' | '*' | '/' | '%' }
  | { type: 'paren'; value: '(' | ')' }
  | { type: 'comma' }

type FormulaValue = number | number[]

function tokenize(input: string): Token[] {
  const tokens: Token[] = []
  let i = 0

  while (i < input.length) {
    const ch = input[i] ?? ''
    if (/\s/.test(ch)) {
      i += 1
      continue
    }
    if (ch === '{') {
      const end = input.indexOf('}', i + 1)
      if (end === -1) throw new Error("Unclosed field reference '{'")
      tokens.push({ type: 'ref', value: input.slice(i + 1, end).trim() })
      i = end + 1
      continue
    }
    if (/[0-9.]/.test(ch)) {
      let numStr = ''
      while (i < input.length && /[0-9.]/.test(input[i] ?? '')) {
        numStr += input[i]
        i += 1
      }
      const parsed = Number(numStr)
      if (!Number.isFinite(parsed)) throw new Error(`Invalid number: ${numStr}`)
      tokens.push({ type: 'number', value: parsed })
      continue
    }
    if (/[A-Za-z_]/.test(ch)) {
      let ident = ''
      while (i < input.length && /[A-Za-z0-9_]/.test(input[i] ?? '')) {
        ident += input[i]
        i += 1
      }
      tokens.push({ type: 'ident', value: ident.toUpperCase() })
      continue
    }
    if (ch === '+' || ch === '-' || ch === '*' || ch === '/' || ch === '%') {
      tokens.push({ type: 'op', value: ch })
      i += 1
      continue
    }
    if (ch === '(' || ch === ')') {
      tokens.push({ type: 'paren', value: ch })
      i += 1
      continue
    }
    if (ch === ',') {
      tokens.push({ type: 'comma' })
      i += 1
      continue
    }
    throw new Error(`Unexpected character '${ch}' in formula`)
  }

  return tokens
}

function resolveRefValue(ref: string, values: FormValues): FormulaValue {
  if (ref.includes('.')) {
    const [arrayKey, subKey] = ref.split('.', 2)
    if (!arrayKey || !subKey) return []
    const list = values[arrayKey]
    if (!Array.isArray(list)) return []
    return list.map((row) => {
      if (row && typeof row === 'object' && subKey in row) {
        const val = Number((row as Record<string, unknown>)[subKey])
        return Number.isFinite(val) ? val : 0
      }
      return 0
    })
  }

  const raw = values[ref]
  if (typeof raw === 'number') return Number.isFinite(raw) ? raw : 0
  if (typeof raw === 'boolean') return raw ? 1 : 0
  if (typeof raw === 'string' && raw.trim() !== '') {
    const parsed = Number(raw)
    return Number.isFinite(parsed) ? parsed : 0
  }
  return 0
}

function applyBinary(left: FormulaValue, right: FormulaValue, fn: (a: number, b: number) => number): FormulaValue {
  if (Array.isArray(left) && Array.isArray(right)) {
    if (left.length !== right.length) {
      throw new Error('Formula arrays have different lengths')
    }
    return left.map((value, index) => fn(value, right[index] ?? 0))
  }
  if (Array.isArray(left)) {
    const scalar = right as number
    return left.map((value) => fn(value, scalar))
  }
  if (Array.isArray(right)) {
    const scalar = left as number
    return right.map((value) => fn(scalar, value))
  }
  return fn(left, right)
}

function applyUnary(value: FormulaValue, fn: (n: number) => number): FormulaValue {
  return Array.isArray(value) ? value.map(fn) : fn(value)
}

function flattenNumbers(values: FormulaValue[]): number[] {
  const result: number[] = []
  for (const value of values) {
    if (Array.isArray(value)) result.push(...value)
    else result.push(value)
  }
  return result
}

function firstNumber(value: FormulaValue | undefined): number {
  if (value === undefined) return 0
  return Array.isArray(value) ? (value[0] ?? 0) : value
}

class FormulaParser {
  private pos = 0
  private readonly tokens: Token[]
  private readonly values: FormValues

  constructor(tokens: Token[], values: FormValues) {
    this.tokens = tokens
    this.values = values
  }

  parse(): number {
    if (this.tokens.length === 0) return 0
    const result = this.parseAddSub()
    if (this.pos < this.tokens.length) {
      throw new Error('Unexpected trailing tokens in formula')
    }
    if (Array.isArray(result)) {
      return result.reduce((acc, value) => acc + value, 0)
    }
    return Number.isFinite(result) ? result : 0
  }

  private peek(): Token | undefined {
    return this.tokens[this.pos]
  }

  private consume(): Token | undefined {
    const tok = this.tokens[this.pos]
    this.pos += 1
    return tok
  }

  private parseAddSub(): FormulaValue {
    let left = this.parseMulDiv()
    while (true) {
      const tok = this.peek()
      if (tok?.type === 'op' && (tok.value === '+' || tok.value === '-')) {
        this.consume()
        const right = this.parseMulDiv()
        left = applyBinary(left, right, (a, b) => (tok.value === '+' ? a + b : a - b))
      } else {
        break
      }
    }
    return left
  }

  private parseMulDiv(): FormulaValue {
    let left = this.parseUnary()
    while (true) {
      const tok = this.peek()
      if (tok?.type === 'op' && (tok.value === '*' || tok.value === '/' || tok.value === '%')) {
        this.consume()
        const right = this.parseUnary()
        const op = tok.value
        left = applyBinary(left, right, (a, b) => {
          if (op === '*') return a * b
          if (b === 0) return 0
          return op === '/' ? a / b : a % b
        })
      } else {
        break
      }
    }
    return left
  }

  private parseUnary(): FormulaValue {
    const tok = this.peek()
    if (tok?.type === 'op' && tok.value === '-') {
      this.consume()
      return applyUnary(this.parseUnary(), (value) => -value)
    }
    if (tok?.type === 'op' && tok.value === '+') {
      this.consume()
      return this.parseUnary()
    }
    return this.parsePrimary()
  }

  private parsePrimary(): FormulaValue {
    const tok = this.consume()
    if (!tok) throw new Error('Unexpected end of formula')

    if (tok.type === 'number') return tok.value
    if (tok.type === 'ref') return resolveRefValue(tok.value, this.values)
    if (tok.type === 'paren' && tok.value === '(') {
      const inner = this.parseAddSub()
      const close = this.consume()
      if (close?.type !== 'paren' || close.value !== ')') {
        throw new Error("Expected ')'")
      }
      return inner
    }
    if (tok.type === 'ident') return this.parseFunctionCall(tok.value)
    throw new Error('Invalid formula token')
  }

  private parseFunctionCall(name: string): FormulaValue {
    const open = this.consume()
    if (open?.type !== 'paren' || open.value !== '(') {
      throw new Error(`Expected '(' after function ${name}`)
    }

    const args: FormulaValue[] = []
    const next = this.peek()
    if (!(next?.type === 'paren' && next.value === ')')) {
      while (true) {
        args.push(this.parseAddSub())
        const sep = this.peek()
        if (sep?.type === 'comma') {
          this.consume()
          continue
        }
        break
      }
    }

    const close = this.consume()
    if (close?.type !== 'paren' || close.value !== ')') {
      throw new Error(`Expected ')' after arguments of ${name}`)
    }

    const numbers = flattenNumbers(args)
    switch (name) {
      case 'SUM':
        return numbers.reduce((a, b) => a + b, 0)
      case 'AVG':
        return numbers.length === 0 ? 0 : numbers.reduce((a, b) => a + b, 0) / numbers.length
      case 'MIN':
        return numbers.length === 0 ? 0 : Math.min(...numbers)
      case 'MAX':
        return numbers.length === 0 ? 0 : Math.max(...numbers)
      case 'COUNT':
        return numbers.length
      case 'ROUND': {
        const decimals = Math.max(0, Math.min(6, Math.trunc(firstNumber(args[1]))))
        const factor = 10 ** decimals
        return applyUnary(args[0] ?? 0, (value) => Math.round(value * factor) / factor)
      }
      case 'ABS':
        return applyUnary(args[0] ?? 0, Math.abs)
      default:
        throw new Error(`Unsupported formula function: ${name}`)
    }
  }
}

export function evaluateFormula(formula: string, values: FormValues): number {
  const trimmed = formula.trim()
  if (!trimmed) return 0
  try {
    return new FormulaParser(tokenize(trimmed), values).parse()
  } catch {
    return 0
  }
}

export function applyCalculatedFields(schema: FormSchema, values: FormValues): FormValues {
  const nextValues: FormValues = { ...values }
  const calcFields: FormField[] = []
  for (const page of schema.pages) {
    for (const field of page.fields) {
      if (field.type === 'calculated' && field.formula) calcFields.push(field)
    }
  }
  for (const field of calcFields) {
    nextValues[field.key] = evaluateFormula(field.formula ?? '', nextValues)
  }
  return nextValues
}
