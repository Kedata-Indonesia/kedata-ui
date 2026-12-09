<script lang="ts">
import type { HTMLAttributes } from 'vue'
import type { PolymorphicProps } from '../factory.ts'

export interface TocTitleBaseProps extends PolymorphicProps {}
export interface TocTitleProps
  extends
    TocTitleBaseProps,
    /**
     * @vue-ignore
     */
    HTMLAttributes {}
</script>

<script setup lang="ts">
import { kedata } from '../factory.ts'
import { useForwardExpose } from '../../utils/use-forward-expose.ts'
import { useTocContext } from './use-toc-context.ts'

defineProps<TocTitleProps>()
const toc = useTocContext()

useForwardExpose()
</script>

<template>
  <kedata.h2 v-bind="toc.getTitleProps()" :as-child="asChild">
    <slot />
  </kedata.h2>
</template>
