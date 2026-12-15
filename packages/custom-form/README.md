# @kedataindo/custom-form

Client-only schema-to-form renderer for React, Vue, Solid, iframe, and Shadow DOM.

## Install

```bash
pnpm add @kedataindo/custom-form react
# or vue / solid-js
```

## React

```tsx
import type { FormSchemaInput } from '@kedataindo/custom-form'
import { FormRenderer } from '@kedataindo/custom-form/react'

const schema: FormSchemaInput = {
  title: 'Pendaftaran',
  pages: [
    {
      id: 'p1',
      title: 'Data',
      fields: [
        { id: 'f1', key: 'name', type: 'text', label: 'Nama', validation: { required: true } },
        { id: 'f2', key: 'email', type: 'email', label: 'Email', validation: { required: true } },
      ],
    },
  ],
}

export function App() {
  return <FormRenderer schema={schema} onSubmit={(values) => console.log(values)} />
}
```

## Vue

```vue
<script setup lang="ts">
import type { FormSchemaInput, FormValues } from '@kedataindo/custom-form'
import { FormRenderer } from '@kedataindo/custom-form/vue'

const schema: FormSchemaInput = {
  id: 'register',
  title: 'Pendaftaran',
  pages: [
    {
      id: 'p1',
      title: 'Data',
      fields: [
        { id: 'f1', key: 'name', type: 'text', label: 'Nama', validation: { required: true } },
        { id: 'f2', key: 'email', type: 'email', label: 'Email', validation: { required: true } },
      ],
    },
  ],
}

function handleSubmit(values: FormValues) {
  console.log(values)
}
</script>

<template>
  <FormRenderer :schema="schema" @submit="handleSubmit" />
</template>
```

Or via render function:

```ts
import { createApp, h } from 'vue'
import { FormRenderer } from '@kedataindo/custom-form/vue'

createApp({
  render: () => h(FormRenderer, { schema, onSubmit: (values) => console.log(values) }),
}).mount('#app')
```

## Solid

```ts
import { render } from 'solid-js/web'
import { FormRenderer } from '@kedataindo/custom-form/solid'

render(() => FormRenderer({ schema, onSubmit: (values) => console.log(values) }), document.getElementById('app')!)
```

## Iframe

Parent page:

```ts
import { createIframeResizer } from '@kedataindo/custom-form/iframe'

const cleanup = createIframeResizer(iframe, { origin: 'https://app.example.com' })
```

Child page (`?schema=<encoded JSON>`):

```ts
import { mountEmbedPage } from '@kedataindo/custom-form'

const handle = mountEmbedPage({
  targetOrigin: 'https://app.example.com',
  onSubmit: (values) => console.log(values),
})
```

## Shadow DOM web component

```ts
import { defineKedataForm } from '@kedataindo/custom-form'

defineKedataForm()
```

```html
<kedata-form></kedata-form>
<script>
  const el = document.querySelector('kedata-form')
  el.schema = schemaObject
  el.addEventListener('kdf:submit', (event) => console.log(event.detail))
</script>
```

Core APIs (`createFormStore`, `validateForm`, `evaluateFormula`, `FormSchema`) are exported from
`@kedataindo/custom-form`.

## Supported fields

`text`, `textarea`, `number`, `email`, `phone`, `url`, `date`, `time`, `select`, `radio`, `checkbox`, `switch`,
`heading`, `divider`, `rating`, `scale`, `signature`, `file`, `repeater`, `matrix`, `calculated`.

Logic rules support `equals`, `not_equals`, `contains`, `gt`, `lt`, `is_empty`, `is_not_empty` with `show`, `hide`,
`enable`, `disable`, `require`, `unrequire` actions. Formulas support `+ - * / %`, parentheses, field references
`{key}`, repeater refs `{items.amount}`, and functions `SUM`, `AVG`, `MIN`, `MAX`, `COUNT`, `ROUND`, `ABS`.
