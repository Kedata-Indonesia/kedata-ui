<script setup lang="ts">
import { Clipboard, type ClipboardRootEmits, type ClipboardRootProps } from '@kedataindo/vue/clipboard'
import { useForwardPropsEmits } from '@kedataindo/vue'

const props = defineProps<ClipboardRootProps>()
const emits = defineEmits<ClipboardRootEmits>()
const localProps = useForwardPropsEmits(props, emits)
</script>

<template>
  <Clipboard.Root default-value="https.//github.com/Kedata-Indonesia/kedata-ui" v-bind="localProps">
    <Clipboard.Label>Copy this link</Clipboard.Label>
    <Clipboard.Control>
      <Clipboard.Input />
      <Clipboard.Trigger>
        <Clipboard.Indicator>
          Copy
          <template #copied>Copied!</template>
        </Clipboard.Indicator>
      </Clipboard.Trigger>
    </Clipboard.Control>
  </Clipboard.Root>
</template>
