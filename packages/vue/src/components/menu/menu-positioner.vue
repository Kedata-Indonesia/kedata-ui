<script lang="ts">
import type { HTMLAttributes } from 'vue'
import type { PolymorphicProps } from '../factory.ts'

export interface MenuPositionerBaseProps extends PolymorphicProps {}
export interface MenuPositionerProps
  extends
    MenuPositionerBaseProps,
    /**
     * @vue-ignore
     */
    HTMLAttributes {}
</script>

<script setup lang="ts">
import { useForwardExpose } from '../../utils/use-forward-expose.ts'
import { kedata } from '../factory.ts'
import { usePresenceContext } from '../presence/index.ts'
import { useMenuContext } from './use-menu-context.ts'

defineProps<MenuPositionerProps>()

const menu = useMenuContext()
const presence = usePresenceContext()

useForwardExpose()
</script>

<template>
  <kedata.div v-if="!presence.unmounted" v-bind="menu.getPositionerProps()" :as-child="asChild">
    <slot />
  </kedata.div>
</template>
