<script setup lang="ts">
import { QrCode } from '@kedataindo/vue/qr-code'
import button from 'styles/button.module.css'
import styles from 'styles/qr-code.module.css'
</script>

<template>
  <QrCode.Root :class="styles.Root" defaultValue="http://github.com/Kedata-Indonesia/kedata-ui">
    <QrCode.Frame :class="styles.Frame">
      <QrCode.Pattern :class="styles.Pattern" />
    </QrCode.Frame>
    <QrCode.DownloadTrigger :class="button.Root" fileName="qr-code.png" mimeType="image/png">
      Download
    </QrCode.DownloadTrigger>
  </QrCode.Root>
</template>
