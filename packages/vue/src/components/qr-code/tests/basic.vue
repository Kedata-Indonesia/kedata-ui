<script setup lang="ts">
import { QrCode, type QrCodeRootEmits, type QrCodeRootProps } from '@kedataindo/vue/qr-code'
import { useForwardPropsEmits } from '@kedataindo/vue'

const props = defineProps<QrCodeRootProps>()
const emits = defineEmits<QrCodeRootEmits>()
const localProps = useForwardPropsEmits(props, emits)
</script>

<template>
  <QrCode.Root value="http://github.com/Kedata-Indonesia/kedata-ui" v-bind="localProps">
    <QrCode.Frame>
      <QrCode.Pattern />
    </QrCode.Frame>
    <QrCode.Overlay>
      <img src="https://github.com/Kedata-Indonesia/kedata-ui/icon-192.png" alt="" />
    </QrCode.Overlay>
    <QrCode.DownloadTrigger fileName="qr-code.png" mimeType="image/png">Download</QrCode.DownloadTrigger>
    <QrCode.Context v-slot="api">
      <button @click="api.setValue('https://example.com')">Set value</button>
    </QrCode.Context>
  </QrCode.Root>
</template>
