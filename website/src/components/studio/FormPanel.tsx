'use client'
import { ArrowDownIcon, ArrowUpIcon, PlusIcon, Trash2Icon, XIcon } from 'lucide-react'
import { useState } from 'react'
import { Button } from '~/components/ui/button'
import { IconButton } from '~/components/ui/icon-button'
import { Input } from '~/components/ui/input'
import { Tabs } from '~/components/ui/tabs'
import { Flex, Grid, styled } from 'styled-system/jsx'
import { FIELD_TYPES, type FormTemplateId } from './builder'
import type { FormField, FormSchemaInput } from './form-core'
import { FormSettingsPanel } from './FormSettingsPanel'
import { SectionTitle } from './SectionTitle'
import { StudioField } from './StudioField'

interface Props {
  schema: FormSchemaInput
  pageIndex: number
  selectedFieldId: string | null
  onSelectPage: (index: number) => void
  onAddPage: () => void
  onRemovePage: () => void
  onUpdatePage: (index: number, title: string) => void
  onAddField: (type: FormField['type']) => void
  onSelectField: (id: string) => void
  onMoveField: (id: string, direction: -1 | 1) => void
  onRemoveField: (id: string) => void
  onUpdateSchema: (patch: Partial<FormSchemaInput>) => void
  onApplyTemplate: (template: FormTemplateId) => void
}

export const FormPanel = (props: Props) => {
  const { schema, pageIndex, selectedFieldId } = props
  const [activeTab, setActiveTab] = useState<'fields' | 'form'>('fields')
  const page = schema.pages[pageIndex]
  if (!page) return null

  return (
    <Flex direction="column" gap="4">
      <Tabs.Root
        value={activeTab}
        onValueChange={(details) => setActiveTab(details.value as 'fields' | 'form')}
        variant="enclosed"
        size="sm"
        w="full"
      >
        <Tabs.List w="full">
          <Tabs.Trigger value="fields" flex="1" justifyContent="center">
            Fields ({page.fields.length})
          </Tabs.Trigger>
          <Tabs.Trigger value="form" flex="1" justifyContent="center">
            Pengaturan Form
          </Tabs.Trigger>
          <Tabs.Indicator />
        </Tabs.List>
      </Tabs.Root>

      {activeTab === 'form' ? (
        <FormSettingsPanel
          schema={schema}
          onUpdateSchema={props.onUpdateSchema}
          onApplyTemplate={props.onApplyTemplate}
        />
      ) : (
        <Flex direction="column" gap="4">
          <Flex direction="column" gap="2.5">
            <Flex justify="space-between" align="center">
              <SectionTitle>Halaman</SectionTitle>
              <Flex gap="1">
                <Button size="xs" variant="outline" onClick={props.onAddPage}>
                  <PlusIcon size={12} />
                  Halaman
                </Button>
                <IconButton
                  size="xs"
                  variant="ghost"
                  aria-label="Hapus halaman"
                  title="Hapus halaman"
                  disabled={schema.pages.length <= 1}
                  onClick={props.onRemovePage}
                >
                  <Trash2Icon size={12} />
                </IconButton>
              </Flex>
            </Flex>
            <Tabs.Root
              value={String(pageIndex)}
              onValueChange={(details) => {
                const next = Number(details.value)
                if (Number.isInteger(next)) props.onSelectPage(next)
              }}
              variant="enclosed"
              size="sm"
            >
              <Tabs.List overflowX="auto" maxW="full">
                {schema.pages.map((item, index) => (
                  <Tabs.Trigger key={item.id} value={String(index)} whiteSpace="nowrap">
                    {item.title || `Halaman ${index + 1}`}
                  </Tabs.Trigger>
                ))}
                <Tabs.Indicator />
              </Tabs.List>
            </Tabs.Root>
            <StudioField label="Judul halaman">
              <Input
                size="xs"
                value={page.title}
                onChange={(event) => props.onUpdatePage(pageIndex, event.target.value)}
              />
            </StudioField>
          </Flex>

          <Flex direction="column" gap="2">
            <SectionTitle>Tambah Field</SectionTitle>
            <Grid columns={2} gap="1.5">
              {FIELD_TYPES.map((item) => (
                <Button
                  key={item.type}
                  size="xs"
                  variant="outline"
                  justifyContent="flex-start"
                  gap="1.5"
                  data-testid={`add-field-${item.type}`}
                  onClick={() => props.onAddField(item.type)}
                >
                  <PlusIcon size={11} />
                  <styled.span truncate>{item.label}</styled.span>
                </Button>
              ))}
            </Grid>
          </Flex>

          <Flex direction="column" gap="2">
            <SectionTitle>Field di Halaman</SectionTitle>
            {page.fields.length === 0 ? (
              <styled.p
                fontSize="xs"
                color="fg.muted"
                borderWidth="1px"
                borderStyle="dashed"
                borderColor="border.default"
                borderRadius="l2"
                p="3"
                textAlign="center"
              >
                Belum ada field. Klik tipe field di atas untuk menambahkan.
              </styled.p>
            ) : (
              <Flex direction="column" gap="1.5">
                {page.fields.map((field) => {
                  const isSelected = field.id === selectedFieldId
                  return (
                    <Flex
                      key={field.id}
                      align="center"
                      gap="1"
                      borderWidth="1px"
                      borderColor={isSelected ? 'colorPalette.default' : 'border.default'}
                      borderRadius="l2"
                      p="1.5"
                      bg={isSelected ? 'colorPalette.a2' : 'bg.subtle'}
                      transition="all 150ms ease"
                    >
                      <Button
                        size="xs"
                        variant="ghost"
                        flex="1"
                        minW="0"
                        h="auto"
                        py="1"
                        px="1.5"
                        flexDirection="column"
                        alignItems="flex-start"
                        gap="0.5"
                        onClick={() => props.onSelectField(field.id)}
                      >
                        <styled.span truncate maxW="full" fontWeight={isSelected ? 'semibold' : 'medium'}>
                          {field.label || field.key}
                        </styled.span>
                        <styled.small fontSize="2xs" color="fg.muted" fontFamily="mono">
                          {field.type}
                        </styled.small>
                      </Button>
                      <Flex gap="0.5">
                        <IconButton
                          size="xs"
                          variant="ghost"
                          aria-label="Naik"
                          onClick={() => props.onMoveField(field.id, -1)}
                        >
                          <ArrowUpIcon size={12} />
                        </IconButton>
                        <IconButton
                          size="xs"
                          variant="ghost"
                          aria-label="Turun"
                          onClick={() => props.onMoveField(field.id, 1)}
                        >
                          <ArrowDownIcon size={12} />
                        </IconButton>
                        <IconButton
                          size="xs"
                          variant="ghost"
                          aria-label="Hapus"
                          onClick={() => props.onRemoveField(field.id)}
                        >
                          <XIcon size={12} />
                        </IconButton>
                      </Flex>
                    </Flex>
                  )
                })}
              </Flex>
            )}
          </Flex>
        </Flex>
      )}
    </Flex>
  )
}
