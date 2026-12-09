<script lang="ts">
import type { SVGAttributes } from 'vue'
import type { PolymorphicProps } from '../factory.ts'

export interface ProgressCircleBaseProps extends PolymorphicProps {}
export interface ProgressCircleProps
  extends
    ProgressCircleBaseProps,
    /**
     * @vue-ignore
     */
    SVGAttributes {}
</script>

<script setup lang="ts">
import { kedata } from '../factory.ts'
import { useProgressContext } from './use-progress-context.ts'
import { useForwardExpose } from '../../utils/use-forward-expose.ts'

defineProps<ProgressCircleProps>()
const progress = useProgressContext()

useForwardExpose()
</script>

<template>
  <kedata.svg v-bind="progress.getCircleProps()" :as-child="asChild">
    <slot />
  </kedata.svg>
</template>
