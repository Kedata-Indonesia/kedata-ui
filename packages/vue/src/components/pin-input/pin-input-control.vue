<script lang="ts">
import type { HTMLAttributes } from 'vue'
import type { PolymorphicProps } from '../factory.ts'

export interface PinInputControlBaseProps extends PolymorphicProps {}
export interface PinInputControlProps
  extends
    PinInputControlBaseProps,
    /**
     * @vue-ignore
     */
    HTMLAttributes {}
</script>

<script setup lang="ts">
import { kedata } from '../factory.ts'
import { usePinInputContext } from './use-pin-input-context.ts'
import { useFieldContext } from '../field/index.ts'
import { useForwardExpose } from '../../utils/use-forward-expose.ts'

defineProps<PinInputControlProps>()
const pinInput = usePinInputContext()
const field = useFieldContext()

useForwardExpose()
</script>

<template>
  <kedata.div :aria-describedby="field?.ariaDescribedby" v-bind="pinInput.getControlProps()" :as-child="asChild">
    <slot />
  </kedata.div>
</template>
