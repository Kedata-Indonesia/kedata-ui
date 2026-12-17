// @vitest-environment jsdom
import { describe, expect, it } from 'vitest'
import { mountForm } from '../src/dom-renderer'
import type { FormSchemaInput } from '../src/types'

const schema: FormSchemaInput = {
  id: 'dom-form',
  title: 'Form DOM',
  pages: [
    {
      id: 'p1',
      title: 'Data',
      fields: [
        { id: 'f1', key: 'name', type: 'text', label: 'Nama' },
        {
          id: 'f2',
          key: 'kind',
          type: 'select',
          label: 'Jenis',
          options: [
            { label: 'Pribadi', value: 'personal' },
            { label: 'Bisnis', value: 'business' },
          ],
        },
        { id: 'f3', key: 'company', type: 'text', label: 'Perusahaan', hiddenByDefault: true },
      ],
    },
  ],
  rules: [
    {
      id: 'r1',
      name: 'Bisnis',
      match: 'all',
      conditions: [{ fieldKey: 'kind', operator: 'equals', value: 'business' }],
      actions: [{ type: 'show', targetFieldKey: 'company' }],
    },
  ],
}

describe('dom renderer', () => {
  it('renders schema, handles input, and toggles conditional fields', () => {
    const container = document.createElement('div')
    document.body.appendChild(container)
    const handle = mountForm(container, { schema })

    expect(container.querySelector('.kdf-title')?.textContent).toBe('Form DOM')
    expect(container.querySelector('[data-kdf-field="company"]')).toBeNull()

    const name = container.querySelector<HTMLInputElement>('input[name="name"]')
    expect(name).not.toBeNull()
    if (!name) throw new Error('name input missing')
    name.value = 'Budi'
    name.dispatchEvent(new Event('input'))
    expect(handle.store.getState().values.name).toBe('Budi')

    handle.store.setValue('kind', 'business')
    expect(container.querySelector('[data-kdf-field="company"]')).not.toBeNull()

    handle.destroy()
    expect(container.querySelector('.kdf-root')).toBeNull()
    container.remove()
  })
})

describe('dom focus keys', () => {
  it('restores focus on the same repeater subfield input', () => {
    const container = document.createElement('div')
    document.body.appendChild(container)
    const handle = mountForm(container, {
      schema: {
        id: 'rep',
        title: 'Rep',
        pages: [
          {
            id: 'p',
            title: 'P',
            fields: [
              {
                id: 'r',
                key: 'items',
                type: 'repeater',
                label: 'Items',
                subFields: [{ id: 's', key: 'amount', type: 'text', label: 'Amount' }],
              },
            ],
          },
        ],
      },
    })
    handle.store.addRepeaterRow('items')
    handle.store.addRepeaterRow('items')
    const inputs = container.querySelectorAll<HTMLInputElement>('.kdf-repeater-row input')
    expect(inputs[0]?.dataset.kdfKey).toBe('items::0::amount')
    expect(inputs[1]?.dataset.kdfKey).toBe('items::1::amount')
    const first = inputs[0]
    if (!first) throw new Error('repeater input missing')
    first.focus()
    handle.store.updateRepeaterRow('items', 1, 'amount', '5')
    expect(document.activeElement?.dataset.kdfKey).toBe('items::0::amount')
    handle.destroy()
    container.remove()
  })

  it('restores focus on the same checkbox option', () => {
    const container = document.createElement('div')
    document.body.appendChild(container)
    const handle = mountForm(container, {
      schema: {
        id: 'chk',
        title: 'Chk',
        pages: [
          {
            id: 'p',
            title: 'P',
            fields: [
              {
                id: 'c',
                key: 'c',
                type: 'checkbox',
                label: 'C',
                options: [
                  { label: 'A', value: 'a' },
                  { label: 'B', value: 'b' },
                ],
              },
            ],
          },
        ],
      },
    })
    const inputs = container.querySelectorAll<HTMLInputElement>('input')
    const second = inputs[1]
    if (!second) throw new Error('checkbox missing')
    second.focus()
    second.click()
    expect(document.activeElement?.dataset.kdfKey).toBe('c::b')
    expect(handle.store.getState().values.c).toEqual(['b'])
    handle.destroy()
    container.remove()
  })
})

describe('progress bar', () => {
  it('tracks filled input fields and starts empty', () => {
    const container = document.createElement('div')
    document.body.appendChild(container)
    const handle = mountForm(container, {
      schema: {
        id: 'progress',
        title: 'Progress',
        settings: { showProgressBar: true },
        pages: [
          {
            id: 'p',
            title: 'P',
            fields: [
              { id: 'a', key: 'a', type: 'text', label: 'A' },
              { id: 'b', key: 'b', type: 'text', label: 'B' },
              { id: 'h', key: 'h', type: 'heading', label: 'H' },
            ],
          },
        ],
      },
    })

    const bar = () => container.querySelector<HTMLElement>('.kdf-progress-bar')
    const meta = () => container.querySelector('.kdf-progress-meta')?.textContent
    expect(bar()?.style.width).toBe('0%')
    expect(meta()).toBe('0 dari 2 field0%')

    handle.store.setValue('a', 'x')
    expect(bar()?.style.width).toBe('50%')

    handle.store.setValue('a', '   ')
    expect(bar()?.style.width).toBe('0%')

    handle.store.setValue('a', 'x')
    handle.store.setValue('b', 'y')
    expect(bar()?.style.width).toBe('100%')

    handle.destroy()
    container.remove()
  })

  it('counts a selected file as filled', () => {
    const container = document.createElement('div')
    document.body.appendChild(container)
    const handle = mountForm(container, {
      schema: {
        id: 'progress-file',
        title: 'Progress',
        settings: { showProgressBar: true },
        pages: [
          {
            id: 'p',
            title: 'P',
            fields: [{ id: 'f', key: 'f', type: 'file', label: 'F' }],
          },
        ],
      },
    })

    const bar = () => container.querySelector<HTMLElement>('.kdf-progress-bar')
    expect(bar()?.style.width).toBe('0%')
    handle.store.setValue('f', new File(['x'], 'a.txt'))
    expect(bar()?.style.width).toBe('100%')

    handle.destroy()
    container.remove()
  })
})
