import { describe, expect, it } from 'vitest'
import { applyTemplate, createField, moveField } from './builder'
import { defaultSchema } from './default-schema'
import { codeSnippet, parseSchema } from './export'

describe('parseSchema', () => {
  it('accepts a valid schema', () => {
    const schema = parseSchema(JSON.stringify(defaultSchema))
    expect(schema?.pages).toHaveLength(1)
  })

  it('rejects malformed pages, fields, rules, theme, and settings', () => {
    expect(parseSchema('null')).toBeNull()
    expect(parseSchema('{}')).toBeNull()
    expect(parseSchema('{"pages":[]}')).toBeNull()
    expect(parseSchema('{"pages":[{}]}')).toBeNull()
    expect(parseSchema('{"pages":[{"id":"p","fields":[{}]}]}')).toBeNull()
    expect(parseSchema('{"pages":[{"id":"p","fields":[]}],"rules":{}}')).toBeNull()
    expect(parseSchema('{"pages":[{"id":"p","fields":[]}],"theme":"dark"}')).toBeNull()
    expect(parseSchema('{"pages":[{"id":"p","fields":[]}],"settings":[]}')).toBeNull()
  })
})

describe('builder', () => {
  it('generates unique keys and moves fields', () => {
    const page = defaultSchema.pages[0]
    if (!page) throw new Error('default page missing')
    const text = createField(defaultSchema, 'text')
    expect(text.key).toBe('text')
    const next = createField({ ...defaultSchema, pages: [{ ...page, fields: [text] }] }, 'text')
    expect(next.key).toBe('text2')

    const firstId = page.fields[0]?.id
    if (!firstId) throw new Error('default field missing')
    const moved = moveField(defaultSchema, 0, firstId, 1)
    expect(moved.pages[0]?.fields[1]?.id).toBe(firstId)
  })

  it('applies templates and renders snippets', () => {
    const steps = applyTemplate(defaultSchema, 'steps')
    expect(steps.pages.length).toBeGreaterThan(1)
    expect(steps.settings?.showProgressBar).toBe(true)

    const plain = applyTemplate(defaultSchema, 'plain')
    expect(plain.pages).toHaveLength(1)
    expect(plain.settings?.showProgressBar).toBe(false)

    expect(codeSnippet(defaultSchema, 'react')).toContain('FormRenderer')
  })
})
