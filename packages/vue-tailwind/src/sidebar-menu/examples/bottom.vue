<script setup lang="ts">
import { markRaw } from 'vue'
import { SidebarMenu } from '@kedataindo/vue-tailwind'
import { KiHomeSolid, KiLogoutOutline, KiSettingsOutline } from '@kedataindo/vue-icons'

const items = [
  { id: 'home', label: 'Home', href: '#', icon: markRaw(KiHomeSolid) },
  { id: 'settings', label: 'Settings', href: '#', icon: markRaw(KiSettingsOutline) },
]

const footerItems = [{ id: 'logout', label: 'Logout', href: '#', icon: markRaw(KiLogoutOutline) }]
</script>

<template>
  <div class="flex h-[768px] w-64 flex-col rounded-lg border border-dark-200 p-3 dark:border-dark-600">
    <SidebarMenu :items="items" active-id="home" />
    <div class="mt-auto border-t border-dark-200 pt-3 dark:border-dark-600">
      <SidebarMenu :items="footerItems" aria-label="Sidebar footer menu" />
    </div>
  </div>
</template>
