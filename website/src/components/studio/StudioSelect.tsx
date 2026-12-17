'use client'
import { createListCollection } from '@kedataindo/react/collection'
import { CheckIcon, ChevronsUpDownIcon } from 'lucide-react'
import { useMemo } from 'react'
import { Select } from '~/components/ui/select'

export interface SelectOption {
  label: string
  value: string
}

interface Props {
  value: string
  options: SelectOption[]
  onChange: (value: string) => void
  label?: string
  ariaLabel?: string
  size?: 'sm' | 'md'
  disabled?: boolean
}

export const StudioSelect = (props: Props) => {
  const { value, options, onChange, label, ariaLabel, size = 'sm', disabled } = props
  const collection = useMemo(() => createListCollection({ items: options }), [options])

  return (
    <Select.Root
      collection={collection}
      value={[value]}
      onValueChange={(details) => {
        const next = details.value[0]
        if (next !== undefined) onChange(next)
      }}
      positioning={{ sameWidth: true }}
      size={size}
      disabled={disabled}
    >
      {label && (
        <Select.Label textStyle="xs" color="fg.muted">
          {label}
        </Select.Label>
      )}
      <Select.Control>
        <Select.Trigger aria-label={ariaLabel} h="8" fontSize="xs" px="2">
          <Select.ValueText placeholder="Pilih..." />
          <ChevronsUpDownIcon size={14} />
        </Select.Trigger>
      </Select.Control>
      <Select.Positioner>
        <Select.Content>
          {collection.items.map((item) => (
            <Select.Item key={item.value} item={item} fontSize="sm">
              <Select.ItemText>{item.label}</Select.ItemText>
              <Select.ItemIndicator>
                <CheckIcon size={14} />
              </Select.ItemIndicator>
            </Select.Item>
          ))}
        </Select.Content>
      </Select.Positioner>
    </Select.Root>
  )
}
