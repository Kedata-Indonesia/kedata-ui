import { createApp, h } from 'vue'
import { FormRenderer } from '../src/vue'
import { demoSchema } from './schema'

createApp({
  render: () =>
    h(FormRenderer, {
      schema: demoSchema,
      onSubmit: async (values: Record<string, unknown>) => {
        await fetch('/api/register', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(values),
        })
      },
    }),
}).mount('#app')
