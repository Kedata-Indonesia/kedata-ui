<script setup lang="ts">
import { ref, markRaw } from 'vue'
import { SidebarMenu } from '@kedataindo/vue-tailwind'
import {
  KiCheveronLeftOutline,
  KiHomeSolid,
  KiSettingsOutline,
  KiUserOutline,
  KiUsersOutline,
} from '@kedataindo/vue-icons'

const logoMarkClass = [
  'flex size-8 items-center justify-center rounded-lg',
  'bg-dark-900 text-sm font-bold text-white',
  'dark:bg-dark-50 dark:text-dark-900',
].join(' ')

const toggleClass = [
  'absolute right-0 top-1/2 z-[1] flex size-8 translate-x-1/2 -translate-y-1/2',
  'items-center justify-center rounded-full border border-dark-200 bg-white',
  'text-dark-500 hover:bg-dark-100 dark:border-dark-600 dark:bg-dark-900',
  'dark:text-dark-300 dark:hover:bg-dark-700',
].join(' ')

const panelClass = [
  'relative flex h-[768px] flex-col rounded-lg border border-dark-200',
  'transition-[width] duration-200 dark:border-dark-600',
].join(' ')

const collapsed = ref(false)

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

const miniClassNames = {
  trigger: 'mx-auto size-10 justify-center p-0',
  itemLabel: 'hidden',
  itemBadge: 'hidden',
  itemIndicator: 'hidden',
  collapse: 'hidden',
  group: 'hidden',
}
</script>

<template>
  <div :class="`${panelClass} ${collapsed ? 'w-20 p-2' : 'w-64 p-3'}`">
    <div class="flex h-10 items-center gap-2" :class="collapsed ? 'mb-2' : 'mb-3'">
      <span :class="`${logoMarkClass} shrink-0`">K</span>
      <span v-if="!collapsed" class="text-sm font-semibold">Kedata</span>
    </div>
    <button
      type="button"
      :class="toggleClass"
      :aria-label="collapsed ? 'Expand sidebar' : 'Collapse sidebar'"
      @click="collapsed = !collapsed"
    >
      <KiCheveronLeftOutline class="size-4 transition-transform" :class="collapsed ? 'rotate-180' : ''" />
    </button>
    <SidebarMenu
      :items="items"
      active-id="home"
      :default-open-ids="['settings']"
      :class-names="collapsed ? miniClassNames : undefined"
    />
  </div>
</template>
