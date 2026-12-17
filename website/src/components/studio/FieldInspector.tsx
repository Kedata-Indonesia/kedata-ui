'use client'
import { MousePointerClickIcon } from 'lucide-react'
import { Checkbox } from '~/components/ui/checkbox'
import { Input } from '~/components/ui/input'
import { Flex, Grid, styled } from 'styled-system/jsx'
import { FIELD_TYPES, OPTION_TYPES } from './builder'
import { FieldAdvancedSettings } from './FieldAdvancedSettings'
import { FieldOptionsEditor } from './FieldOptionsEditor'
import type { FieldColSpan, FieldValidation, FormField } from './form-core'
import { StudioField } from './StudioField'
import { StudioSelect } from './StudioSelect'

interface Props {
  field: FormField | null
  onChange: (patch: Partial<FormField>) => void
}

const COLSPAN_OPTIONS = [3, 4, 6, 12].map((span) => ({
  label: `${span} / 12`,
  value: String(span),
}))

const TYPE_OPTIONS = FIELD_TYPES.map((item) => ({ label: item.label, value: item.type }))

export const FieldInspector = (props: Props) => {
  const { field, onChange } = props
  if (!field) {
    return (
      <Flex
        direction="column"
        align="center"
        justify="center"
        gap="2"
        textAlign="center"
        color="fg.muted"
        borderWidth="1px"
        borderStyle="dashed"
        borderColor="border.default"
        borderRadius="l3"
        p="6"
        bg="bg.subtle"
      >
        <MousePointerClickIcon size={20} />
        <styled.p fontSize="xs" maxW="200px">
          Pilih field di panel kiri untuk mengatur label, layout, dan validasinya.
        </styled.p>
      </Flex>
    )
  }

  const validation = field.validation ?? {}
  const updateValidation = (patch: Partial<FieldValidation>) => {
    const next: Record<string, unknown> = { ...validation, ...patch }
    const cleaned: Record<string, unknown> = {}
    for (const [key, value] of Object.entries(next)) {
      if (value !== undefined && value !== false) cleaned[key] = value
    }
    onChange({ validation: cleaned })
  }

  const showOptions = OPTION_TYPES.includes(field.type)
  const isLayout = field.type === 'heading' || field.type === 'divider'

  return (
    <Flex direction="column" gap="4">
      <Flex
        justify="space-between"
        align="center"
        gap="2"
        p="2.5"
        borderRadius="l2"
        bg="bg.subtle"
        borderWidth="1px"
        borderColor="border.default"
      >
        <styled.span fontSize="xs" fontWeight="semibold" truncate>
          {field.label || field.key}
        </styled.span>
        <styled.span
          fontSize="2xs"
          fontFamily="mono"
          px="1.5"
          py="0.5"
          borderRadius="l1"
          bg="gray.a3"
          color="fg.muted"
          flexShrink="0"
        >
          {field.type}
        </styled.span>
      </Flex>

      <Flex direction="column" gap="2.5">
        <styled.h3 fontSize="xs" textTransform="uppercase" letterSpacing="wider" color="fg.muted" fontWeight="semibold">
          Umum
        </styled.h3>
        <StudioField label="Label">
          <Input size="xs" value={field.label} onChange={(event) => onChange({ label: event.target.value })} />
        </StudioField>
        <StudioField label="Key">
          <Input size="xs" value={field.key} onChange={(event) => onChange({ key: event.target.value.trim() })} />
        </StudioField>
        <StudioSelect
          label="Tipe"
          value={field.type}
          options={TYPE_OPTIONS}
          onChange={(type) => onChange({ type: type as FormField['type'] })}
        />
      </Flex>

      {!isLayout && (
        <Flex direction="column" gap="2.5" pt="3" borderTopWidth="1px" borderColor="border.default">
          <styled.h3
            fontSize="xs"
            textTransform="uppercase"
            letterSpacing="wider"
            color="fg.muted"
            fontWeight="semibold"
          >
            Tampilan & Validasi
          </styled.h3>
          <StudioField label="Placeholder">
            <Input
              size="xs"
              value={field.placeholder ?? ''}
              onChange={(event) => onChange({ placeholder: event.target.value })}
            />
          </StudioField>
          <StudioField label="Help text">
            <Input
              size="xs"
              value={field.helpText ?? ''}
              onChange={(event) => onChange({ helpText: event.target.value })}
            />
          </StudioField>
          <Grid columns={2} gap="2" alignItems="end">
            <StudioSelect
              label="Lebar (colSpan)"
              value={String(field.colSpan ?? 12)}
              options={COLSPAN_OPTIONS}
              onChange={(value) => onChange({ colSpan: Number(value) as FieldColSpan })}
            />
          </Grid>
          <Flex gap="4" wrap="wrap">
            <Checkbox
              size="sm"
              checked={Boolean(validation.required)}
              onCheckedChange={(details) => updateValidation({ required: details.checked === true || undefined })}
            >
              Wajib
            </Checkbox>
            <Checkbox
              size="sm"
              checked={Boolean(field.hiddenByDefault)}
              onCheckedChange={(details) => onChange({ hiddenByDefault: details.checked === true })}
            >
              Tersembunyi default
            </Checkbox>
          </Flex>
        </Flex>
      )}

      {showOptions && <FieldOptionsEditor field={field} onChange={onChange} />}

      <FieldAdvancedSettings field={field} onChange={onChange} updateValidation={updateValidation} />
    </Flex>
  )
}
