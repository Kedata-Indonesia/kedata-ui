<script lang="ts">
import type { HTMLAttributes } from 'vue'
import type { PolymorphicProps } from '../factory.ts'

export interface ScrollAreaContentBaseProps extends PolymorphicProps {}
export interface ScrollAreaContentProps
  extends
    ScrollAreaContentBaseProps,
    /**
     * @vue-ignore
     */
    HTMLAttributes {}
</script>

<script setup lang="ts">
import { useForwardExpose } from '../../utils/use-forward-expose.ts'
import { kedata } from '../factory.ts'
import { useScrollAreaContext } from './use-scroll-area-context.ts'

defineProps<ScrollAreaContentProps>()
const scrollArea = useScrollAreaContext()

useForwardExpose()
</script>

<template>
  <kedata.div v-bind="scrollArea.getContentProps()" :as-child="asChild">
    <slot />
  </kedata.div>
</template>
