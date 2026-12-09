<script setup lang="ts">
import { Collapsible, type CollapsibleRootEmits, type CollapsibleRootProps } from '@kedataindo/vue/collapsible'
import { useForwardPropsEmits } from '@kedataindo/vue'

const props = defineProps<CollapsibleRootProps>()
const emits = defineEmits<CollapsibleRootEmits>()
const localProps = useForwardPropsEmits(props, emits)
</script>

<template>
  <Collapsible.Root v-bind="localProps">
    <Collapsible.Trigger>Toggle</Collapsible.Trigger>
    <Collapsible.Content>Content</Collapsible.Content>
  </Collapsible.Root>
</template>
