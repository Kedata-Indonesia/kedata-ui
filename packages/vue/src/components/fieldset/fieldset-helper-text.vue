<script lang="ts">
import type { HTMLAttributes } from 'vue'
import type { PolymorphicProps } from '../factory.ts'

export interface FieldsetHelperTextBaseProps extends PolymorphicProps {}
export interface FieldsetHelperTextProps
  extends
    FieldsetHelperTextBaseProps,
    /**
     * @vue-ignore
     */
    HTMLAttributes {}
</script>

<script setup lang="ts">
import { kedata } from '../factory.ts'
import { useFieldsetContext } from './use-fieldset-context.ts'
import { useForwardExpose } from '../../utils/use-forward-expose.ts'

defineProps<FieldsetHelperTextProps>()
const fieldset = useFieldsetContext()

useForwardExpose()
</script>

<template>
  <kedata.span v-bind="fieldset.getHelperTextProps()" :as-child="asChild">
    <slot />
  </kedata.span>
</template>
