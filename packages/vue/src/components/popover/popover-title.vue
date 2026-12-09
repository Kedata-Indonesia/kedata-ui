<script lang="ts">
import type { HTMLAttributes } from 'vue'
import type { PolymorphicProps } from '../factory.ts'

export interface PopoverTitleBaseProps extends PolymorphicProps {}
export interface PopoverTitleProps
  extends
    PopoverTitleBaseProps,
    /**
     * @vue-ignore
     */
    HTMLAttributes {}
</script>

<script setup lang="ts">
import { kedata } from '../factory.ts'
import { usePopoverContext } from './use-popover-context.ts'
import { useForwardExpose } from '../../utils/use-forward-expose.ts'

defineProps<PopoverTitleProps>()
const popover = usePopoverContext()

useForwardExpose()
</script>

<template>
  <kedata.h2 v-bind="popover.getTitleProps()" :as-child="asChild">
    <slot />
  </kedata.h2>
</template>
