import { defineComponent, h, onBeforeUnmount, onMounted, ref, watch, type PropType } from 'vue'
import { mountForm, type FormRendererHandle } from './dom-renderer'
import type { FormSchema, FormSchemaInput, FormValues } from './types'

export const FormRenderer = defineComponent({
  name: 'KedataFormRenderer',
  props: {
    schema: {
      type: Object as PropType<FormSchemaInput | FormSchema>,
      required: true,
    },
    initialValues: {
      type: Object as PropType<FormValues>,
      default: undefined,
    },
    onSubmit: {
      type: Function as PropType<(values: FormValues) => Promise<void> | void>,
      default: undefined,
    },
    onChange: {
      type: Function as PropType<(values: FormValues) => void>,
      default: undefined,
    },
    onPageChange: {
      type: Function as PropType<(pageIndex: number) => void>,
      default: undefined,
    },
  },
  setup(props, { expose }) {
    const container = ref<HTMLDivElement | null>(null)
    let handle: FormRendererHandle | null = null

    onMounted(() => {
      if (!container.value) return
      handle = mountForm(container.value, {
        schema: props.schema,
        initialValues: props.initialValues,
        onSubmit: (values) => props.onSubmit?.(values),
        onChange: (values) => props.onChange?.(values),
        onPageChange: (page) => props.onPageChange?.(page),
      })
    })

    watch(
      () => props.schema,
      (schema) => handle?.updateSchema(schema),
      { deep: true },
    )

    onBeforeUnmount(() => {
      handle?.destroy()
      handle = null
    })

    expose({ getStore: () => handle?.store ?? null })

    return () => h('div', { ref: container })
  },
})
