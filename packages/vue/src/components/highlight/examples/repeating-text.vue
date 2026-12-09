<script setup lang="ts">
import { Highlight } from '@kedataindo/vue/highlight'
import styles from 'styles/highlight.module.css'
</script>

<template>
  <p :class="styles.Text">
    <Highlight
      :class="styles.Mark"
      query="@github.com/Kedata-Indonesia/kedata-ui"
      text="Contact us at support@github.com/Kedata-Indonesia/kedata-ui or sales@github.com/Kedata-Indonesia/kedata-ui for assistance."
      match-all
    />
  </p>
</template>
