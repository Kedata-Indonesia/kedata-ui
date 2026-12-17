'use client'
import { Input } from '~/components/ui/input'
import { Textarea } from '~/components/ui/textarea'
import { Flex, Grid } from 'styled-system/jsx'
import { FORM_TEMPLATES, type FormTemplateId, templateOf } from './builder'
import type { FormSchemaInput, ThemePreset } from './form-core'
import { SectionTitle } from './SectionTitle'
import { StudioField } from './StudioField'
import { StudioSelect } from './StudioSelect'

const PRESET_OPTIONS: Array<{ label: string; value: ThemePreset }> = [
  { label: 'zinc', value: 'zinc' },
  { label: 'slate', value: 'slate' },
  { label: 'blue', value: 'blue' },
  { label: 'emerald', value: 'emerald' },
  { label: 'rose', value: 'rose' },
]

const MODE_OPTIONS = [
  { label: 'light', value: 'light' },
  { label: 'dark', value: 'dark' },
]

const TEMPLATE_OPTIONS = FORM_TEMPLATES.map((item) => ({ label: item.label, value: item.id }))

interface Props {
  schema: FormSchemaInput
  onUpdateSchema: (patch: Partial<FormSchemaInput>) => void
  onApplyTemplate: (template: FormTemplateId) => void
}

export const FormSettingsPanel = (props: Props) => {
  const { schema } = props

  return (
    <Flex direction="column" gap="3">
      <SectionTitle>Identitas & Tema</SectionTitle>
      <StudioField label="Judul">
        <Input
          size="xs"
          value={schema.title}
          onChange={(event) => props.onUpdateSchema({ title: event.target.value })}
        />
      </StudioField>
      <StudioField label="Deskripsi">
        <Textarea
          size="sm"
          rows={2}
          value={schema.description ?? ''}
          onChange={(event) => props.onUpdateSchema({ description: event.target.value })}
        />
      </StudioField>
      <StudioSelect
        label="Template"
        value={templateOf(schema)}
        options={TEMPLATE_OPTIONS}
        onChange={(value) => props.onApplyTemplate(value as FormTemplateId)}
      />
      <Grid columns={2} gap="2">
        <StudioSelect
          label="Preset"
          value={schema.theme?.preset ?? 'zinc'}
          options={PRESET_OPTIONS}
          onChange={(preset) =>
            props.onUpdateSchema({
              theme: {
                preset: preset as ThemePreset,
                mode: schema.theme?.mode ?? 'light',
              },
            })
          }
        />
        <StudioSelect
          label="Mode"
          value={schema.theme?.mode ?? 'light'}
          options={MODE_OPTIONS}
          onChange={(mode) =>
            props.onUpdateSchema({
              theme: {
                preset: schema.theme?.preset ?? 'zinc',
                mode: mode === 'dark' ? 'dark' : 'light',
              },
            })
          }
        />
      </Grid>
      <StudioField label="Label Submit">
        <Input
          size="xs"
          value={schema.settings?.submitLabel ?? ''}
          onChange={(event) =>
            props.onUpdateSchema({
              settings: { ...schema.settings, submitLabel: event.target.value },
            })
          }
        />
      </StudioField>
    </Flex>
  )
}
