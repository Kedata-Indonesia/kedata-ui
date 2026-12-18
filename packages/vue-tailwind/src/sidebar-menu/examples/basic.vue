<script setup lang="ts">
import { markRaw } from 'vue'
import { SidebarMenu } from '@kedataindo/vue-tailwind'
import { KiHomeSolid, KiSettingsOutline, KiUserOutline, KiUsersOutline } from '@kedataindo/vue-icons'

const items = [
  { id: 'home', label: 'Home', href: '#', icon: markRaw(KiHomeSolid) },
  {
    id: 'settings',
    label: 'Settings',
    icon: markRaw(KiSettingsOutline),
    children: [
      { id: 'profile', label: 'Profile', href: '#', icon: markRaw(KiUserOutline) },
      { id: 'users', label: 'Users', badge: 12, icon: markRaw(KiUsersOutline) },
    ],
  },
]
</script>

<template>
  <div class="flex h-[768px] w-64 flex-col rounded-lg border border-dark-200 p-3 dark:border-dark-600">
    <SidebarMenu :items="items" active-id="home" :default-open-ids="['settings']" />
  </div>
</template>
