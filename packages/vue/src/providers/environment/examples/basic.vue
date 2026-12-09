<script setup lang="ts">
import { EnvironmentProvider } from '@kedataindo/vue/environment'
import Usage from './usage.vue'
</script>

<template>
  <EnvironmentProvider>
    <Usage />
  </EnvironmentProvider>
</template>
