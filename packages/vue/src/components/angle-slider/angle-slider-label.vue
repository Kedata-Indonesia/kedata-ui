<script lang="ts">
import type { LabelHTMLAttributes } from 'vue'
import type { PolymorphicProps } from '../factory.ts'

export interface AngleSliderLabelBaseProps extends PolymorphicProps {}
export interface AngleSliderLabelProps
  extends
    AngleSliderLabelBaseProps,
    /**
     * @vue-ignore
     */
    LabelHTMLAttributes {}
</script>

<script setup lang="ts">
import { useForwardExpose } from '../../utils/use-forward-expose.ts'
import { kedata } from '../factory.ts'
import { useAngleSliderContext } from './use-angle-slider-context.ts'

defineProps<AngleSliderLabelProps>()

const angleSlider = useAngleSliderContext()

useForwardExpose()
</script>

<template>
  <kedata.label v-bind="angleSlider.getLabelProps()" :as-child="asChild">
    <slot />
  </kedata.label>
</template>
