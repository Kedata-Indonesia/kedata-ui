<script setup lang="ts">
import { JsonTreeView } from '@kedataindo/vue/json-tree-view'
import { ChevronRightIcon } from 'lucide-vue-next'
import styles from 'styles/json-tree-view.module.css'

const data = new Map<string, any>([
  ['name', 'kedata-json-tree'],
  ['license', 'MIT'],
  ['elements', new Set(['kedata', 123, false, true, null, undefined, 456n])],
  [
    'nested',
    new Map<string, any>([
      [
        'taglines',
        new Set([
          { name: 'kedata', feature: 'headless components' },
          { name: 'kedata', feature: 'framework agnostic' },
          { name: 'kedata', feature: 'accessible by default' },
        ]),
      ],
    ]),
  ],
])
</script>

<template>
  <JsonTreeView.Root :defaultExpandedDepth="1" :class="styles.Root" :data="data">
    <JsonTreeView.Tree :class="styles.Tree">
      <template #arrow>
        <ChevronRightIcon />
      </template>
    </JsonTreeView.Tree>
  </JsonTreeView.Root>
</template>
