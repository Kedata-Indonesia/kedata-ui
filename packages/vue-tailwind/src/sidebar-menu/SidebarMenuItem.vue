<script setup lang="ts">
import { computed } from 'vue'
import { KiCheveronRightOutline } from '@kedataindo/vue-icons'
import type { SidebarMenuItem as SidebarMenuItemType } from './index.types'
import type useSidebarMenu from './useSidebarMenu'

type SidebarMenuApi = ReturnType<typeof useSidebarMenu>

const props = defineProps<{
  item: SidebarMenuItemType
  api: SidebarMenuApi
}>()

const children = computed(() => props.item.children ?? [])
const hasChildren = computed(() => children.value.length > 0)
const active = computed(() => props.item.active ?? props.item.id === props.api.getActiveId())
const isLink = computed(() => Boolean(props.item.href) && !hasChildren.value)
const triggerProps = computed(() => props.api.getTriggerProps(props.item, active.value, hasChildren.value))
</script>

<template>
  <li v-bind="api.getItemProps()">
    <component
      :is="isLink ? 'a' : 'button'"
      v-bind="triggerProps"
      :href="isLink ? item.href : undefined"
      :type="isLink ? undefined : 'button'"
      :disabled="!isLink && item.disabled ? true : undefined"
      :tabindex="isLink && item.disabled ? -1 : undefined"
    >
      <component v-if="item.icon" :is="item.icon" v-bind="api.getItemIconProps()" />
      <span v-bind="api.getItemLabelProps()">{{ item.label }}</span>
      <span v-if="item.badge !== undefined && item.badge !== null" v-bind="api.getItemBadgeProps()">
        {{ item.badge }}
      </span>
      <KiCheveronRightOutline v-if="hasChildren" v-bind="api.getItemIndicatorProps(item)" />
    </component>

    <div v-if="hasChildren" v-bind="api.getCollapseProps(item)">
      <ul v-bind="api.getGroupProps()">
        <SidebarMenuItem v-for="child in children" :key="child.id" :item="child" :api="api" />
      </ul>
    </div>
  </li>
</template>
