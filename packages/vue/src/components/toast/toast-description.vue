<script lang="ts">
import type { HTMLAttributes } from 'vue'
import type { PolymorphicProps } from '../factory.ts'

export interface ToastDescriptionBaseProps extends PolymorphicProps {}
export interface ToastDescriptionProps
  extends
    ToastDescriptionBaseProps,
    /**
     * @vue-ignore
     */
    HTMLAttributes {}
</script>

<script setup lang="ts">
import { kedata } from '../factory.ts'
import { useToastContext } from './use-toast-context.ts'
import { useForwardExpose } from '../../utils/use-forward-expose.ts'

defineProps<ToastDescriptionProps>()
const toast = useToastContext()

useForwardExpose()
</script>

<template>
  <kedata.div v-bind="toast.getDescriptionProps()" :as-child="asChild">
    <slot />
  </kedata.div>
</template>
