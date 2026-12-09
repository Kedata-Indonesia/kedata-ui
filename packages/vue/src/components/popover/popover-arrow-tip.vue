<script lang="ts">
import type { HTMLAttributes } from 'vue'
import type { PolymorphicProps } from '../factory.ts'

export interface PopoverArrowTipBaseProps extends PolymorphicProps {}
export interface PopoverArrowTipProps
  extends
    PopoverArrowTipBaseProps,
    /**
     * @vue-ignore
     */
    HTMLAttributes {}
</script>

<script setup lang="ts">
import { kedata } from '../factory.ts'
import { usePopoverContext } from './use-popover-context.ts'
import { useForwardExpose } from '../../utils/use-forward-expose.ts'

defineProps<PopoverArrowTipProps>()
const popover = usePopoverContext()

useForwardExpose()
</script>

<template>
  <kedata.div v-bind="popover.getArrowTipProps()" :as-child="asChild">
    <slot />
  </kedata.div>
</template>
