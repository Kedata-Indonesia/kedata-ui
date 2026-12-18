<script setup lang="ts">
import { markRaw } from 'vue'
import { SidebarMenu } from '@kedataindo/vue-tailwind'
import { KiHomeSolid, KiSettingsOutline } from '@kedataindo/vue-icons'

const logoMarkClass = [
  'flex size-8 items-center justify-center rounded-lg',
  'bg-dark-900 text-sm font-bold text-white',
  'dark:bg-dark-50 dark:text-dark-900',
].join(' ')

const items = [
  { id: 'home', label: 'Home', href: '#', icon: markRaw(KiHomeSolid) },
  { id: 'settings', label: 'Settings', href: '#', icon: markRaw(KiSettingsOutline) },
]
</script>

<template>
  <div class="flex h-[768px] w-64 flex-col rounded-lg border border-dark-200 p-3 dark:border-dark-600">
    <div class="mb-3 flex h-10 items-center gap-2">
      <span :class="logoMarkClass">K</span>
      <span class="text-sm font-semibold">Kedata</span>
    </div>
    <SidebarMenu :items="items" active-id="home" />
  </div>
</template>
