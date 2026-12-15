import { describe, expect, it, vi } from 'vitest'
import { evaluateFormula } from '../src/expression'
import { createFormStore } from '../src/store'
import type { FormSchemaInput } from '../src/types'
import { validateForm } from '../src/validation'

function baseSchema(): FormSchemaInput {
  return {
    id: 'form-1',
    title: 'Pendaftaran',
    pages: [
      {
        id: 'p1',
        title: 'Data',
        fields: [
          { id: 'f1', key: 'name', type: 'text', label: 'Nama', validation: { required: true } },
          { id: 'f2', key: 'email', type: 'email', label: 'Email', validation: { required: true } },
          {
            id: 'f3',
            key: 'kind',
            type: 'select',
            label: 'Jenis',
            options: [
              { label: 'Pribadi', value: 'personal' },
              { label: 'Bisnis', value: 'business' },
            ],
          },
          {
            id: 'f4',
            key: 'company',
            type: 'text',
            label: 'Perusahaan',
            hiddenByDefault: true,
          },
          { id: 'f5', key: 'price', type: 'number', label: 'Harga' },
          { id: 'f6', key: 'qty', type: 'number', label: 'Qty', defaultValue: 2 },
          {
            id: 'f7',
            key: 'total',
            type: 'calculated',
            label: 'Total',
            formula: 'ROUND({price} * {qty}, 0)',
          },
        ],
      },
      { id: 'p2', title: 'Review', fields: [] },
    ],
    rules: [
      {
        id: 'r1',
        name: 'Bisnis',
        match: 'all',
        conditions: [{ fieldKey: 'kind', operator: 'equals', value: 'business' }],
        actions: [
          { type: 'show', targetFieldKey: 'company' },
          { type: 'require', targetFieldKey: 'company' },
        ],
      },
    ],
  }
}

describe('form core', () => {
  it('fills defaults and calculates fields', () => {
    const store = createFormStore(baseSchema())
    store.setValue('price', '1500')
    expect(store.getState().values.total).toBe(3000)
  })

  it('evaluates logic rules', () => {
    const store = createFormStore(baseSchema())
    expect(store.getState().fieldStates.company?.visible).toBe(false)
    store.setValue('kind', 'business')
    expect(store.getState().fieldStates.company?.visible).toBe(true)
    expect(store.getState().fieldStates.company?.required).toBe(true)
  })

  it('validates fields and email format', () => {
    const schema = baseSchema()
    const normalized = createFormStore(schema).getState().schema
    const invalid = validateForm(normalized, { name: 'A', email: 'salah' })
    expect(invalid.valid).toBe(false)
    expect(invalid.errors.email).toBeTruthy()

    const valid = validateForm(normalized, { name: 'A', email: 'a@b.co' })
    expect(valid.valid).toBe(true)
  })

  it('supports formulas and functions', () => {
    expect(evaluateFormula('SUM({price} * {qty}, 10)', { price: '5', qty: 2 })).toBe(20)
    expect(evaluateFormula('AVG(2, 4, 6)', {})).toBe(4)
    expect(evaluateFormula('ROUND(10 / 3, 2)', {})).toBe(3.33)
    expect(
      evaluateFormula('SUM({items.amount})', {
        items: [{ amount: '100' }, { amount: 50 }],
      }),
    ).toBe(150)
  })

  it('multiplies repeater arrays row-wise', () => {
    expect(
      evaluateFormula('ROUND(SUM({items.price} * {items.qty}), 0)', {
        items: [
          { price: 100, qty: 2 },
          { price: 50, qty: 1 },
        ],
      }),
    ).toBe(250)
  })

  it('counts empty or missing repeater refs as 0', () => {
    expect(evaluateFormula('COUNT({items.amount})', { items: [] })).toBe(0)
    expect(evaluateFormula('COUNT({items.amount})', {})).toBe(0)
    expect(
      evaluateFormula('COUNT({items.amount})', {
        items: [{ amount: 1 }, { amount: 2 }],
      }),
    ).toBe(2)
  })

  it('validates file size and accept rules', () => {
    const normalized = createFormStore({
      pages: [
        {
          id: 'p',
          title: 'P',
          fields: [
            {
              id: 'f',
              key: 'file',
              type: 'file',
              label: 'File',
              validation: { maxFileSizeMb: 1, accept: ['image/*'] },
            },
          ],
        },
      ],
    }).getState().schema
    const tooBig = validateForm(normalized, {
      file: [{ name: 'a.png', size: 2 * 1024 * 1024, contentType: 'image/png' }],
    })
    expect(tooBig.errors.file).toBeTruthy()
    const wrongType = validateForm(normalized, {
      file: [{ name: 'a.txt', size: 10, contentType: 'text/plain' }],
    })
    expect(wrongType.errors.file).toBeTruthy()
    const ok = validateForm(normalized, {
      file: [{ name: 'a.png', size: 10, contentType: 'image/png' }],
    })
    expect(ok.valid).toBe(true)
  })

  it('validates next page and submits only visible values', async () => {
    const store = createFormStore(baseSchema())
    expect(store.nextPage()).toBe(false)
    expect(store.getState().errors.name).toBeTruthy()

    store.setValue('name', 'A')
    store.setValue('email', 'a@b.co')
    store.setValue('kind', 'business')
    store.setValue('company', 'PT X')
    store.setValue('price', '10')
    expect(store.nextPage()).toBe(true)
    expect(store.getState().currentPageIndex).toBe(1)
    const onSubmit = vi.fn()
    const ok = await store.submit(onSubmit)
    expect(ok).toBe(true)
    expect(onSubmit).toHaveBeenCalledWith(
      expect.objectContaining({
        name: 'A',
        email: 'a@b.co',
        kind: 'business',
        company: 'PT X',
        total: 20,
      }),
    )
  })

  it('drops hidden values from submitted payload', async () => {
    const store = createFormStore(baseSchema())
    store.setValue('name', 'A')
    store.setValue('email', 'a@b.co')
    store.setValue('company', 'PT X')
    const onSubmit = vi.fn()
    await store.submit(onSubmit)
    expect((onSubmit.mock.calls[0]?.[0] as Record<string, unknown> | undefined)?.company).toBeUndefined()
  })

  it('handles repeater and matrix mutations', () => {
    const schema: FormSchemaInput = {
      pages: [
        {
          id: 'p',
          title: 'Page',
          fields: [
            {
              id: 'r',
              key: 'items',
              type: 'repeater',
              label: 'Items',
              subFields: [{ id: 's', key: 'amount', type: 'number', label: 'Amount' }],
            },
            {
              id: 'm',
              key: 'scores',
              type: 'matrix',
              label: 'Scores',
              matrixRows: [{ id: 'row1', label: 'Satu' }],
              matrixColumns: [{ id: 'c1', label: 'A', value: 'a' }],
            },
          ],
        },
      ],
    }
    const store = createFormStore(schema)
    store.addRepeaterRow('items')
    store.updateRepeaterRow('items', 1, 'amount', '5')
    expect(store.getState().values.items).toEqual([{}, { amount: '5' }])
    store.removeRepeaterRow('items', 0)
    expect(store.getState().values.items).toEqual([{ amount: '5' }])
    store.setValue('scores', { row1: 'a' })
    expect(store.getState().values.scores).toEqual({ row1: 'a' })
  })

  it('updateSchema syncs values, keeps defaults for new fields, and clears submit state', () => {
    const store = createFormStore({
      pages: [
        {
          id: 'p',
          title: 'P',
          fields: [
            { id: 'a', key: 'a', type: 'text', label: 'A' },
            { id: 'b', key: 'b', type: 'text', label: 'B', defaultValue: 'x' },
          ],
        },
      ],
    })
    store.setValue('a', 'old')
    store.updateSchema({
      pages: [
        {
          id: 'p',
          title: 'P2',
          fields: [
            { id: 'b', key: 'b', type: 'text', label: 'B', defaultValue: 'x' },
            { id: 'c', key: 'c', type: 'text', label: 'C', defaultValue: 'y' },
          ],
        },
      ],
    })
    expect(store.getState().values).toEqual({ b: 'x', c: 'y' })
    expect(store.getState().errors.a).toBeUndefined()

    const submitting = createFormStore({
      pages: [{ id: 'p', title: 'P', fields: [{ id: 'n', key: 'n', type: 'text', label: 'N' }] }],
    })
    submitting.setValue('n', 'v')
    submitting.updateSchema({
      pages: [{ id: 'p', title: 'P', fields: [{ id: 'n', key: 'n', type: 'text', label: 'N' }] }],
    })
    expect(store.getState().isSubmitted).toBe(false)
  })

  it('reset restores provided initialValues', () => {
    const store = createFormStore(
      {
        pages: [{ id: 'p', title: 'P', fields: [{ id: 'a', key: 'a', type: 'text', label: 'A' }] }],
      },
      { a: 'seed' },
    )
    store.setValue('a', 'changed')
    store.reset()
    expect(store.getState().values.a).toBe('seed')
  })

  it('ignores updateSchema when schema content unchanged', () => {
    const schema = {
      pages: [{ id: 'p', title: 'P', fields: [{ id: 'a', key: 'a', type: 'text', label: 'A' }] }],
    }
    const store = createFormStore(schema)
    store.setValue('a', 'kept')
    store.updateSchema(schema)
    expect(store.getState().values.a).toBe('kept')
  })
})
