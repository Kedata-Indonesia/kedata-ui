import type { FormSchemaInput } from './form-core'

export const defaultSchema: FormSchemaInput = {
  id: 'studio-form',
  title: 'Formulir Baru',
  description: 'Dibuat dengan Custom Form Studio.',
  theme: { preset: 'zinc', mode: 'light' },
  settings: {
    submitLabel: 'Kirim',
    successMessage: 'Formulir berhasil dikirim.',
    showProgressBar: true,
  },
  pages: [
    {
      id: 'page-1',
      title: 'Halaman 1',
      fields: [
        {
          id: 'field-name',
          key: 'name',
          type: 'text',
          label: 'Nama',
          placeholder: 'Nama lengkap',
          colSpan: 6,
          validation: { required: true },
        },
        {
          id: 'field-email',
          key: 'email',
          type: 'email',
          label: 'Email',
          placeholder: 'nama@example.com',
          colSpan: 6,
          validation: { required: true },
        },
        {
          id: 'field-notes',
          key: 'notes',
          type: 'textarea',
          label: 'Catatan',
          colSpan: 12,
        },
      ],
    },
  ],
  rules: [],
}
