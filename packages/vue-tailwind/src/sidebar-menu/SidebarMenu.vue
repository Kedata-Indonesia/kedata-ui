<script setup lang="ts">
import type { SidebarMenuProps } from './index.types'
import useSidebarMenu from './useSidebarMenu'
import SidebarMenuItem from './SidebarMenuItem.vue'

const props = withDefaults(defineProps<SidebarMenuProps>(), {
  withParts: true,
})

const api = useSidebarMenu(props)
</script>

<template>
  <nav v-bind="api.getRootProps()">
    <ul v-bind="api.getListProps()">
      <SidebarMenuItem v-for="item in api.getItems()" :key="item.id" :item="item" :api="api" />
    </ul>
  </nav>
</template>
