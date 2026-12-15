import type { FormSchemaInput } from '../src/types'

export const demoSchema: FormSchemaInput = {
  id: 'demo-form',
  title: 'Pendaftaran Acara',
  description: 'Contoh schema-driven form: logic kondisional, formula, repeater, dan multi-page.',
  theme: { preset: 'zinc', mode: 'light' },
  settings: {
    submitLabel: 'Kirim Pendaftaran',
    successMessage: 'Pendaftaran berhasil dikirim.',
    showProgressBar: true,
  },
  pages: [
    {
      id: 'page-1',
      title: 'Data Peserta',
      fields: [
        {
          id: 'name',
          key: 'name',
          type: 'text',
          label: 'Nama Lengkap',
          placeholder: 'Budi Santoso',
          colSpan: 6,
          validation: { required: true, minLength: 3 },
        },
        {
          id: 'email',
          key: 'email',
          type: 'email',
          label: 'Email',
          placeholder: 'budi@example.com',
          colSpan: 6,
          validation: { required: true },
        },
        {
          id: 'ticket',
          key: 'ticket',
          type: 'select',
          label: 'Jenis Tiket',
          colSpan: 6,
          options: [
            { label: 'Reguler', value: 'regular' },
            { label: 'VIP', value: 'vip' },
          ],
        },
        {
          id: 'company',
          key: 'company',
          type: 'text',
          label: 'Instansi / Perusahaan',
          placeholder: 'Isi jika tiket VIP',
          colSpan: 6,
          hiddenByDefault: true,
        },
        {
          id: 'workshop',
          key: 'workshop',
          type: 'checkbox',
          label: 'Workshop Tambahan',
          colSpan: 12,
          options: [
            { label: 'Workshop Design System (+150k)', value: 'design' },
            { label: 'Workshop 3D Printing (+200k)', value: 'print' },
          ],
        },
        {
          id: 'notes',
          key: 'notes',
          type: 'textarea',
          label: 'Catatan',
          placeholder: 'Opsional',
          colSpan: 12,
        },
      ],
    },
    {
      id: 'page-2',
      title: 'Pesanan',
      fields: [
        {
          id: 'items',
          key: 'items',
          type: 'repeater',
          label: 'Item Pesanan',
          colSpan: 12,
          subFields: [
            { id: 'item-name', key: 'name', type: 'text', label: 'Nama Item' },
            { id: 'item-price', key: 'price', type: 'number', label: 'Harga' },
            { id: 'item-qty', key: 'qty', type: 'number', label: 'Qty' },
          ],
        },
        {
          id: 'total',
          key: 'total',
          type: 'calculated',
          label: 'Total',
          formula: 'ROUND(SUM({items.price} * {items.qty}), 0)',
          colSpan: 12,
        },
        {
          id: 'agree',
          key: 'agree',
          type: 'switch',
          label: 'Saya menyetujui ketentuan acara',
          colSpan: 12,
          validation: { required: true },
        },
      ],
    },
  ],
  rules: [
    {
      id: 'vip-company',
      name: 'Tampilkan instansi untuk VIP',
      match: 'all',
      conditions: [{ fieldKey: 'ticket', operator: 'equals', value: 'vip' }],
      actions: [
        { type: 'show', targetFieldKey: 'company' },
        { type: 'require', targetFieldKey: 'company' },
      ],
    },
  ],
}
