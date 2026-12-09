<script lang="ts">
import type { HTMLAttributes } from 'vue'
import type { PolymorphicProps } from '../factory.ts'

export interface DrawerIndentBackgroundBaseProps extends PolymorphicProps {}
export interface DrawerIndentBackgroundProps
  extends
    DrawerIndentBackgroundBaseProps,
    /**
     * @vue-ignore
     */
    HTMLAttributes {}
</script>

<script setup lang="ts">
import { kedata } from '../factory.ts'
import { useDrawerStackContext } from './use-drawer-stack-context.ts'
import { useForwardExpose } from '../../utils/index.ts'

defineProps<DrawerIndentBackgroundProps>()

const stackApi = useDrawerStackContext()
useForwardExpose()
</script>

<template>
  <kedata.div v-bind="stackApi.getIndentBackgroundProps()" :as-child="asChild">
    <slot />
  </kedata.div>
</template>
