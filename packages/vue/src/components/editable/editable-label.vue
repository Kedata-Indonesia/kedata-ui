<script lang="ts">
import type { LabelHTMLAttributes } from 'vue'
import type { PolymorphicProps } from '../factory.ts'

export interface EditableLabelBaseProps extends PolymorphicProps {}
export interface EditableLabelProps
  extends
    EditableLabelBaseProps,
    /**
     * @vue-ignore
     */
    LabelHTMLAttributes {}
</script>

<script setup lang="ts">
import { kedata } from '../factory.ts'
import { useEditableContext } from './use-editable-context.ts'
import { useForwardExpose } from '../../utils/use-forward-expose.ts'

defineProps<EditableLabelProps>()
const editable = useEditableContext()

useForwardExpose()
</script>

<template>
  <kedata.label v-bind="editable.getLabelProps()" :as-child="asChild">
    <slot />
  </kedata.label>
</template>
