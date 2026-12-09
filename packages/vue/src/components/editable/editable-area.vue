<script lang="ts">
import type { HTMLAttributes } from 'vue'
import type { PolymorphicProps } from '../factory.ts'

export interface EditableAreaBaseProps extends PolymorphicProps {}
export interface EditableAreaProps
  extends
    EditableAreaBaseProps,
    /**
     * @vue-ignore
     */
    HTMLAttributes {}
</script>

<script setup lang="ts">
import { kedata } from '../factory.ts'
import { useEditableContext } from './use-editable-context.ts'
import { useForwardExpose } from '../../utils/use-forward-expose.ts'

defineProps<EditableAreaProps>()
const editable = useEditableContext()

useForwardExpose()
</script>

<template>
  <kedata.div v-bind="editable.getAreaProps()" :as-child="asChild">
    <slot />
  </kedata.div>
</template>
