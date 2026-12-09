<script setup lang="ts">
import { Accordion } from '@kedataindo/vue/accordion'
import { ChevronDownIcon } from 'lucide-vue-next'
import styles from 'styles/accordion.module.css'

const items = [
  {
    value: 'kedata',
    title: 'What is Kedata UI?',
    content: 'A headless component library for building accessible web apps.',
  },
  {
    value: 'getting-started',
    title: 'How to get started?',
    content: 'Install the package and import the components you need.',
  },
  {
    value: 'maintainers',
    title: 'Who maintains this project?',
    content: 'Kedata UI is maintained by the Kedata UI team.',
  },
]
</script>

<template>
  <Accordion.Root :class="styles.Root">
    <Accordion.Item
      v-for="item in items"
      :key="item.value"
      :class="styles.Item"
      :value="item.value"
      :disabled="item.value === 'getting-started'"
    >
      <Accordion.ItemTrigger :class="styles.ItemTrigger">
        {{ item.title }}
        <Accordion.ItemIndicator :class="styles.ItemIndicator">
          <ChevronDownIcon />
        </Accordion.ItemIndicator>
      </Accordion.ItemTrigger>
      <Accordion.ItemContent :class="styles.ItemContent">
        <div :class="styles.ItemBody">{{ item.content }}</div>
      </Accordion.ItemContent>
    </Accordion.Item>
  </Accordion.Root>
</template>
