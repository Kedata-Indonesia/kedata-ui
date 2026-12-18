'use client'
import { createListCollection } from '@kedataindo/react/collection'
import { CheckIcon, ChevronDownIcon } from 'lucide-react'
import { useMemo } from 'react'
import { Icon } from '~/components/ui/icon'
import { Select } from '~/components/ui/select'

interface Props {
  latest: string
}

export const VersionSelect = (props: Props) => {
  const { latest } = props

  const collection = useMemo(
    () =>
      createListCollection({
        items: [{ label: `v${latest}`, value: latest }],
      }),
    [latest],
  )

  return (
    <Select.Root
      value={[latest]}
      size={{ base: 'md', md: 'sm' }}
      collection={collection}
      variant="ghost"
      positioning={{ placement: 'bottom-end', sameWidth: true }}
      width="fit-content"
    >
      <Select.Control py={{ base: '1', md: '0' }}>
        <Select.Trigger
          aria-label="Select version"
          css={{
            color: 'fg.muted',
            fontWeight: 'medium',
            width: 'fit-content',
            _hover: { color: 'fg.default', '& :where(svg)': { color: 'fg.default' } },
            height: '6',
            gap: '0.5',
            px: '2',
          }}
        >
          <Select.ValueText placeholder="Select a Framework" />
          <Icon color="fg.muted" size="sm" mt="0.5">
            <ChevronDownIcon />
          </Icon>
        </Select.Trigger>
      </Select.Control>
      <Select.Positioner>
        <Select.Content minW="24">
          {collection.items.map((item) => (
            <Select.Item key={item.value} item={item}>
              <Select.ItemText>{item.label}</Select.ItemText>
              <Select.ItemIndicator>
                <CheckIcon />
              </Select.ItemIndicator>
            </Select.Item>
          ))}
        </Select.Content>
      </Select.Positioner>
    </Select.Root>
  )
}
