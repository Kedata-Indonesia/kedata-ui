<script setup lang="ts">
import type { FormSchemaInput, FormValues } from '../src'
import { FormRenderer } from '../src/vue'
import { demoSchema } from './schema'

const schema: FormSchemaInput = demoSchema

async function handleSubmit(values: FormValues) {
  await fetch('/api/register', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(values),
  })
}
</script>

<template>
  <FormRenderer :schema="schema" @submit="handleSubmit" />
</template>
