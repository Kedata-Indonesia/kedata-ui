import { render } from 'solid-js/web'
import { FormRenderer } from '../src/solid'
import { demoSchema } from './schema'

render(
  () =>
    FormRenderer({
      schema: demoSchema,
      onSubmit: async (values) => {
        await fetch('/api/register', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(values),
        })
      },
    }),
  document.getElementById('app')!,
)
