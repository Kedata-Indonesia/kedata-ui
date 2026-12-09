<script lang="ts">
import type { StageTriggerProps } from '@zag-js/floating-panel'
import type { ButtonHTMLAttributes } from 'vue'
import type { PolymorphicProps } from '../factory.ts'

export interface FloatingPanelStageTriggerBaseProps extends StageTriggerProps, PolymorphicProps {}
export interface FloatingPanelStageTriggerProps
  extends
    FloatingPanelStageTriggerBaseProps,
    /**
     * @vue-ignore
     */
    ButtonHTMLAttributes {}
</script>

<script setup lang="ts">
import { useForwardExpose } from '../../utils/use-forward-expose.ts'
import { kedata } from '../factory.ts'
import { useFloatingPanelContext } from './use-floating-panel-context.ts'

const props = defineProps<FloatingPanelStageTriggerProps>()
const floatingPanel = useFloatingPanelContext()

useForwardExpose()
</script>

<template>
  <kedata.button v-bind="floatingPanel.getStageTriggerProps(props)" :as-child="asChild">
    <slot />
  </kedata.button>
</template>
