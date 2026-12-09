<script setup lang="ts">
import { Field } from '@kedataindo/vue/field'
import styles from 'styles/field.module.css'
</script>

<template>
  <Field.Root :class="styles.Root" required>
    <Field.Label :class="styles.Label">
      Username
      <Field.RequiredIndicator />
    </Field.Label>
    <Field.Input :class="styles.Input" />
  </Field.Root>
</template>
