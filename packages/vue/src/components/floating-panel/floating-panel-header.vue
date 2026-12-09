<script lang="ts">
import type { HTMLAttributes } from 'vue'
import type { PolymorphicProps } from '../factory.ts'

export interface FloatingPanelHeaderBaseProps extends PolymorphicProps {}
export interface FloatingPanelHeaderProps
  extends
    FloatingPanelHeaderBaseProps,
    /**
     * @vue-ignore
     */
    HTMLAttributes {}
</script>

<script setup lang="ts">
import { kedata } from '../factory.ts'
import { useFloatingPanelContext } from './use-floating-panel-context.ts'
import { useForwardExpose } from '../../utils/use-forward-expose.ts'

defineProps<FloatingPanelHeaderProps>()
const floatingPanel = useFloatingPanelContext()

useForwardExpose()
</script>

<template>
  <kedata.div v-bind="floatingPanel.getHeaderProps()" :as-child="asChild">
    <slot />
  </kedata.div>
</template>
