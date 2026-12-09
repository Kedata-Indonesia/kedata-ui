<script setup lang="ts">
import { QrCode } from '@kedataindo/vue/qr-code'
import styles from 'styles/qr-code.module.css'
</script>

<template>
  <QrCode.Root
    :class="styles.Root"
    defaultValue="http://github.com/Kedata-Indonesia/kedata-ui"
    :encoding="{ ecc: 'H' }"
  >
    <QrCode.Frame :class="styles.Frame">
      <QrCode.Pattern :class="styles.Pattern" />
    </QrCode.Frame>
    <QrCode.Overlay :class="styles.Overlay">
      <img src="https://github.com/Kedata-Indonesia/kedata-ui/icon-192.png" alt="Kedata UI Logo" />
    </QrCode.Overlay>
  </QrCode.Root>
</template>
