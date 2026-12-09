<script lang="ts">
import type { ItemProps } from '@zag-js/steps'
import type { HTMLAttributes } from 'vue'
import type { PolymorphicProps } from '../factory.ts'

export interface StepsContentBaseProps extends PolymorphicProps, ItemProps {}
export interface StepsContentProps
  extends
    StepsContentBaseProps,
    /**
     * @vue-ignore
     */
    HTMLAttributes {}
</script>

<script setup lang="ts">
import { kedata } from '../factory.ts'
import { useStepsContext } from './use-steps-context.ts'
import { useForwardExpose } from '../../utils/use-forward-expose.ts'

const itemProps = defineProps<StepsContentProps>()
const steps = useStepsContext()

useForwardExpose()
</script>

<template>
  <kedata.div v-bind="steps.getContentProps(itemProps)" :as-child="asChild">
    <slot />
  </kedata.div>
</template>
