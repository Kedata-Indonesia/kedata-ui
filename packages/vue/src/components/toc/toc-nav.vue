<script lang="ts">
import type { HTMLAttributes } from 'vue'
import type { PolymorphicProps } from '../factory.ts'

export interface TocNavBaseProps extends PolymorphicProps {
  placement?: 'left' | 'right'
}
export interface TocNavProps
  extends
    TocNavBaseProps,
    /**
     * @vue-ignore
     */
    HTMLAttributes {}
</script>

<script setup lang="ts">
import { kedata } from '../factory.ts'
import { useForwardExpose } from '../../utils/use-forward-expose.ts'
import { useTocContext } from './use-toc-context.ts'

defineProps<TocNavProps>()
const toc = useTocContext()

useForwardExpose()
</script>

<template>
  <kedata.nav v-bind="toc.getNavProps()" :data-placement="placement" :as-child="asChild">
    <slot />
  </kedata.nav>
</template>
