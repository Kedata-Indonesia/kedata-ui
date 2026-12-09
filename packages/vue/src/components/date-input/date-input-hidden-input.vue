<script lang="ts">
import type { HiddenInputProps } from '@zag-js/date-input'
import type { InputHTMLAttributes } from 'vue'
import type { PolymorphicProps } from '../factory.ts'

export interface DateInputHiddenInputBaseProps extends PolymorphicProps, HiddenInputProps {}
export interface DateInputHiddenInputProps
  extends
    DateInputHiddenInputBaseProps,
    /**
     * @vue-ignore
     */
    InputHTMLAttributes {}
</script>

<script setup lang="ts">
import { useForwardExpose } from '../../utils/use-forward-expose.ts'
import { kedata } from '../factory.ts'
import { useDateInputContext } from './use-date-input-context.ts'

const props = defineProps<DateInputHiddenInputProps>()
const dateInput = useDateInputContext()

useForwardExpose()
</script>

<template>
  <kedata.input v-bind="dateInput.getHiddenInputProps({ index: props.index, name: props.name })" :as-child="asChild">
    <slot />
  </kedata.input>
</template>
