import { FormRenderer } from '../src/react'
import { demoSchema } from './schema'

export function App() {
  return (
    <FormRenderer
      schema={demoSchema}
      onChange={(values) => {
        // Simpan draft atau kirim ke state induk.
        void values
      }}
      onSubmit={async (values) => {
        await fetch('/api/register', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(values),
        })
      }}
    />
  )
}
