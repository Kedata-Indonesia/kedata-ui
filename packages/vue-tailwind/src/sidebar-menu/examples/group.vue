<script setup lang="ts">
import { markRaw } from 'vue'
import { SidebarMenu } from '@kedataindo/vue-tailwind'
import { KiHomeSolid, KiSettingsOutline, KiUsersOutline } from '@kedataindo/vue-icons'

const sections = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    items: [{ id: 'dashboard', label: 'Dashboard', href: '#', icon: markRaw(KiHomeSolid) }],
  },
  {
    id: 'program',
    label: 'Program',
    items: [
      { id: 'explore', label: 'Jelajahi Program', href: '#', icon: markRaw(KiSettingsOutline) },
      { id: 'my-programs', label: 'Program Saya', href: '#', icon: markRaw(KiUsersOutline) },
    ],
  },
]
</script>

<template>
  <div class="flex h-[768px] w-64 flex-col gap-4 rounded-lg border border-dark-200 p-3 dark:border-dark-600">
    <div v-for="section in sections" :key="section.id" class="flex flex-col gap-2">
      <span class="px-3 text-xs font-semibold uppercase tracking-wider text-dark-400 dark:text-dark-500">
        {{ section.label }}
      </span>
      <SidebarMenu :items="section.items" active-id="dashboard" :aria-label="`${section.label} menu`" />
    </div>
  </div>
</template>
