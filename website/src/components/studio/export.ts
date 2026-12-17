import type { FormSchemaInput } from './form-core'

const STORAGE_KEY = 'kedata-custom-form-studio-v1'

export function loadStoredSchema(): FormSchemaInput | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    return parseSchema(raw)
  } catch {
    return null
  }
}

export function saveSchema(schema: FormSchemaInput): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(schema))
  } catch {
    // Storage bisa penuh/diblokir; studio tetap jalan tanpa autosave.
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function isValidField(field: unknown): boolean {
  return (
    isRecord(field) && typeof field.id === 'string' && typeof field.key === 'string' && typeof field.type === 'string'
  )
}

function isValidPage(page: unknown): boolean {
  return isRecord(page) && typeof page.id === 'string' && Array.isArray(page.fields) && page.fields.every(isValidField)
}

function isValidRule(rule: unknown): boolean {
  return isRecord(rule) && typeof rule.id === 'string' && Array.isArray(rule.conditions) && Array.isArray(rule.actions)
}

export function parseSchema(text: string): FormSchemaInput | null {
  try {
    const data: unknown = JSON.parse(text)
    if (!isRecord(data)) return null
    const { pages, rules, theme, settings } = data
    if (!Array.isArray(pages) || pages.length === 0 || !pages.every(isValidPage)) return null
    if (rules !== undefined && (!Array.isArray(rules) || !rules.every(isValidRule))) return null
    if (theme !== undefined && !isRecord(theme)) return null
    if (settings !== undefined && !isRecord(settings)) return null
    return data as unknown as FormSchemaInput
  } catch {
    return null
  }
}

export function downloadSchema(schema: FormSchemaInput): void {
  const blob = new Blob([JSON.stringify(schema, null, 2)], {
    type: 'application/json',
  })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = `${schema.id ?? 'form'}.json`
  link.click()
  URL.revokeObjectURL(url)
}

export type SnippetTarget = 'react' | 'vue' | 'solid'

export const SNIPPET_TARGETS: Array<{ id: SnippetTarget; label: string }> = [
  { id: 'react', label: 'React' },
  { id: 'vue', label: 'Vue' },
  { id: 'solid', label: 'Solid' },
]

export function targetLabel(target: SnippetTarget): string {
  return SNIPPET_TARGETS.find((item) => item.id === target)?.label ?? 'React'
}

export function codeSnippet(schema: FormSchemaInput, target: SnippetTarget): string {
  const json = JSON.stringify(schema, null, 2)

  if (target === 'vue') {
    return `<script setup lang="ts">
import type { FormSchemaInput, FormValues } from '@kedataindo/custom-form'
import { FormRenderer } from '@kedataindo/custom-form/vue'

const schema: FormSchemaInput = ${json}

function handleSubmit(values: FormValues) {
  console.log('submit', values)
}
</script>

<template>
  <FormRenderer :schema="schema" @submit="handleSubmit" />
</template>
`
  }

  if (target === 'solid') {
    return `import type { FormSchemaInput } from '@kedataindo/custom-form'
import { FormRenderer } from '@kedataindo/custom-form/solid'

const schema: FormSchemaInput = ${json}

export function App() {
  return FormRenderer({
    schema,
    onChange: (values) => console.log('change', values),
    onSubmit: (values) => console.log('submit', values),
  })
}
`
  }

  return `import type { FormSchemaInput } from '@kedataindo/custom-form'
import { FormRenderer } from '@kedataindo/custom-form/react'

const schema: FormSchemaInput = ${json}

export function App() {
  return (
    <FormRenderer
      schema={schema}
      onChange={(values) => console.log('change', values)}
      onSubmit={(values) => console.log('submit', values)}
    />
  )
}
`
}
