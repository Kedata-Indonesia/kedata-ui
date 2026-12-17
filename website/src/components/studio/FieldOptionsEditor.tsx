'use client'
import { PlusIcon, XIcon } from 'lucide-react'
import { Button } from '~/components/ui/button'
import { IconButton } from '~/components/ui/icon-button'
import { Input } from '~/components/ui/input'
import { Flex, styled } from 'styled-system/jsx'
import type { FieldOption, FormField } from './form-core'

interface Props {
  field: FormField
  onChange: (patch: Partial<FormField>) => void
}

export const FieldOptionsEditor = (props: Props) => {
  const { field, onChange } = props
  const options = field.options ?? []

  const updateOption = (index: number, patch: Partial<FieldOption>) => {
    onChange({
      options: options.map((option, i) => (i === index ? { ...option, ...patch } : option)),
    })
  }

  return (
    <Flex direction="column" gap="2">
      <Flex justify="space-between" align="center">
        <styled.span fontSize="xs" fontWeight="medium" color="fg.muted">
          Opsi
        </styled.span>
        <Button
          size="xs"
          variant="outline"
          onClick={() =>
            onChange({
              options: [...options, { label: 'Opsi baru', value: `opsi_${options.length + 1}` }],
            })
          }
        >
          <PlusIcon size={12} />
          Opsi
        </Button>
      </Flex>
      {options.map((option, index) => (
        <Flex key={index} gap="1.5" align="center">
          <Input
            size="xs"
            aria-label="Label opsi"
            value={option.label}
            onChange={(event) => updateOption(index, { label: event.target.value })}
          />
          <Input
            size="xs"
            aria-label="Value opsi"
            value={option.value}
            onChange={(event) => updateOption(index, { value: event.target.value })}
          />
          <IconButton
            size="xs"
            variant="ghost"
            aria-label="Hapus opsi"
            onClick={() => onChange({ options: options.filter((_, i) => i !== index) })}
          >
            <XIcon size={12} />
          </IconButton>
        </Flex>
      ))}
    </Flex>
  )
}
