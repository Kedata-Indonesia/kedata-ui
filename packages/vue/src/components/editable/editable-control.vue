<script lang="ts">
import type { HTMLAttributes } from 'vue'
import type { PolymorphicProps } from '../factory.ts'

export interface EditableControlBaseProps extends PolymorphicProps {}
export interface EditableControlProps
  extends
    EditableControlBaseProps,
    /**
     * @vue-ignore
     */
    HTMLAttributes {}
</script>

<script setup lang="ts">
import { kedata } from '../factory.ts'
import { useEditableContext } from './use-editable-context.ts'
import { useForwardExpose } from '../../utils/use-forward-expose.ts'

defineProps<EditableControlProps>()
const editable = useEditableContext()

useForwardExpose()
</script>

<template>
  <kedata.div v-bind="editable.getControlProps()" :as-child="asChild">
    <slot />
  </kedata.div>
</template>
