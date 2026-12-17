'use client'
import { Input } from '~/components/ui/input'
import { Flex, Grid } from 'styled-system/jsx'
import type { FieldValidation, FormField } from './form-core'
import { StudioField } from './StudioField'

interface Props {
  field: FormField
  onChange: (patch: Partial<FormField>) => void
  updateValidation: (patch: Partial<FieldValidation>) => void
}

const TEXT_TYPES = ['text', 'textarea', 'email', 'phone', 'url']

function toNumber(value: string): number | undefined {
  if (value.trim() === '') return undefined
  const parsed = Number(value)
  return Number.isFinite(parsed) ? parsed : undefined
}

export const FieldAdvancedSettings = (props: Props) => {
  const { field, onChange, updateValidation } = props
  const validation = field.validation ?? {}
  const hasAny =
    field.type === 'calculated' || field.type === 'rating' || field.type === 'scale' || TEXT_TYPES.includes(field.type)
  if (!hasAny) return null

  return (
    <Flex direction="column" gap="2.5">
      {field.type === 'calculated' && (
        <StudioField label="Formula">
          <Input
            size="xs"
            placeholder="SUM({a}, {b})"
            value={field.formula ?? ''}
            onChange={(event) => onChange({ formula: event.target.value })}
          />
        </StudioField>
      )}

      {field.type === 'rating' && (
        <StudioField label="Max rating">
          <Input
            size="xs"
            type="number"
            value={field.maxRating === undefined ? '' : String(field.maxRating)}
            onChange={(event) => onChange({ maxRating: toNumber(event.target.value) })}
          />
        </StudioField>
      )}

      {field.type === 'scale' && (
        <Grid columns={2} gap="2">
          <StudioField label="Min">
            <Input
              size="xs"
              type="number"
              value={field.scaleMin === undefined ? '' : String(field.scaleMin)}
              onChange={(event) => onChange({ scaleMin: toNumber(event.target.value) })}
            />
          </StudioField>
          <StudioField label="Max">
            <Input
              size="xs"
              type="number"
              value={field.scaleMax === undefined ? '' : String(field.scaleMax)}
              onChange={(event) => onChange({ scaleMax: toNumber(event.target.value) })}
            />
          </StudioField>
        </Grid>
      )}

      {TEXT_TYPES.includes(field.type) && (
        <Grid columns={2} gap="2">
          <StudioField label="Min length">
            <Input
              size="xs"
              type="number"
              value={validation.minLength === undefined ? '' : String(validation.minLength)}
              onChange={(event) => updateValidation({ minLength: toNumber(event.target.value) })}
            />
          </StudioField>
          <StudioField label="Max length">
            <Input
              size="xs"
              type="number"
              value={validation.maxLength === undefined ? '' : String(validation.maxLength)}
              onChange={(event) => updateValidation({ maxLength: toNumber(event.target.value) })}
            />
          </StudioField>
        </Grid>
      )}
    </Flex>
  )
}
