import { mountForm } from '../src/index'
import { demoSchema } from './schema'

const container = document.getElementById('app')
if (!container) throw new Error('#app not found')

mountForm(container, {
  schema: demoSchema,
  onChange: (values) => {
    container.dataset.values = JSON.stringify(values)
  },
  onSubmit: (values) => {
    container.dataset.submitted = JSON.stringify(values)
  },
})
