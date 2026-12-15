import { createEffect, onCleanup, onMount } from 'solid-js'
import { mountForm, type FormRendererHandle } from './dom-renderer'
import type { FormSchema, FormSchemaInput, FormValues } from './types'

export interface FormRendererProps {
  schema: FormSchemaInput | FormSchema
  initialValues?: FormValues
  onSubmit?: (values: FormValues) => Promise<void> | void
  onChange?: (values: FormValues) => void
  onPageChange?: (pageIndex: number) => void
  class?: string
  style?: string
}

export function FormRenderer(props: FormRendererProps): HTMLDivElement {
  const container = document.createElement('div')
  let handle: FormRendererHandle | null = null

  onMount(() => {
    handle = mountForm(container, {
      schema: props.schema,
      initialValues: props.initialValues,
      onSubmit: (values) => props.onSubmit?.(values),
      onChange: (values) => props.onChange?.(values),
      onPageChange: (page) => props.onPageChange?.(page),
    })
  })

  createEffect(() => {
    const schema = props.schema
    if (handle) handle.updateSchema(schema)
  })

  createEffect(() => {
    if (props.class) container.className = props.class
    if (props.style) container.style.cssText = props.style
  })

  onCleanup(() => {
    handle?.destroy()
    handle = null
  })

  return container
}
