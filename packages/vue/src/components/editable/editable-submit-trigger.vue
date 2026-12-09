<script lang="ts">
import type { ButtonHTMLAttributes } from 'vue'
import type { PolymorphicProps } from '../factory.ts'

export interface EditableSubmitTriggerBaseProps extends PolymorphicProps {}
export interface EditableSubmitTriggerProps
  extends
    EditableSubmitTriggerBaseProps,
    /**
     * @vue-ignore
     */
    ButtonHTMLAttributes {}
</script>

<script setup lang="ts">
import { kedata } from '../factory.ts'
import { useEditableContext } from './use-editable-context.ts'
import { useForwardExpose } from '../../utils/use-forward-expose.ts'

defineProps<EditableSubmitTriggerProps>()
const editable = useEditableContext()

useForwardExpose()
</script>

<template>
  <kedata.button v-bind="editable.getSubmitTriggerProps()" :as-child="asChild">
    <slot />
  </kedata.button>
</template>
