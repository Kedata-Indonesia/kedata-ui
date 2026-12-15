import { createElement, useEffect, useRef, type CSSProperties } from 'react'
import { mountForm, type FormRendererHandle } from './dom-renderer'
import type { FormSchema, FormSchemaInput, FormValues } from './types'

export interface FormRendererProps {
  schema: FormSchemaInput | FormSchema
  initialValues?: FormValues
  onSubmit?: (values: FormValues) => Promise<void> | void
  onChange?: (values: FormValues) => void
  onPageChange?: (pageIndex: number) => void
  className?: string
  style?: CSSProperties
}

export function FormRenderer(props: FormRendererProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const handleRef = useRef<FormRendererHandle | null>(null)
  const callbacks = useRef(props)
  callbacks.current = props

  // biome-ignore lint/correctness/useExhaustiveDependencies: props are read via callbacks ref, mount-once by design
  useEffect(() => {
    const container = containerRef.current
    if (!container) return
    const handle = mountForm(container, {
      schema: props.schema,
      initialValues: props.initialValues,
      onSubmit: (values) => callbacks.current.onSubmit?.(values),
      onChange: (values) => callbacks.current.onChange?.(values),
      onPageChange: (page) => callbacks.current.onPageChange?.(page),
    })
    handleRef.current = handle
    return () => {
      handle.destroy()
      handleRef.current = null
    }
  }, [])

  useEffect(() => {
    handleRef.current?.updateSchema(props.schema)
  }, [props.schema])

  return createElement('div', {
    ref: containerRef,
    className: props.className,
    style: props.style,
  })
}
