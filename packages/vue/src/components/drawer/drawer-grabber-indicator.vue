<script lang="ts">
import type { HTMLAttributes } from 'vue'
import type { PolymorphicProps } from '../factory.ts'

export interface DrawerGrabberIndicatorBaseProps extends PolymorphicProps {}
export interface DrawerGrabberIndicatorProps
  extends
    DrawerGrabberIndicatorBaseProps,
    /**
     * @vue-ignore
     */
    HTMLAttributes {}
</script>

<script setup lang="ts">
import { kedata } from '../factory.ts'
import { useDrawerContext } from './use-drawer-context.ts'
import { useForwardExpose } from '../../utils/index.ts'

defineProps<DrawerGrabberIndicatorProps>()

const drawer = useDrawerContext()
useForwardExpose()
</script>

<template>
  <kedata.div v-bind="drawer.getGrabberIndicatorProps()" :as-child="asChild">
    <slot />
  </kedata.div>
</template>
