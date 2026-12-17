'use client'
import { useEffect, useRef, useState } from 'react'
import { Tabs } from '~/components/ui/tabs'
import { Flex, Grid, styled } from 'styled-system/jsx'
import type { FormField, FormSchemaInput, LogicRule } from './form-core'
import {
  addField,
  applyTemplate,
  createPage,
  createRule,
  moveField,
  removeField,
  removePage,
  removeRule,
  updateField,
  updatePage,
  updateRule,
} from './builder'
import { defaultSchema } from './default-schema'
import {
  codeSnippet,
  downloadSchema,
  loadStoredSchema,
  parseSchema,
  saveSchema,
  type SnippetTarget,
  targetLabel,
} from './export'
import { FieldInspector } from './FieldInspector'
import { FormPanel } from './FormPanel'
import { PreviewPane } from './PreviewPane'
import { RulesEditor } from './RulesEditor'
import { StudioHeader } from './StudioHeader'

interface Props {
  framework?: SnippetTarget
}

export const StudioApp = (props: Props) => {
  const snippetTarget = props.framework ?? 'react'
  const [schema, setSchema] = useState<FormSchemaInput>(defaultSchema)
  const [pageIndex, setPageIndex] = useState(0)
  const [selectedFieldId, setSelectedFieldId] = useState<string | null>(defaultSchema.pages[0]?.fields[0]?.id ?? null)
  const [hydrated, setHydrated] = useState(false)
  const [status, setStatus] = useState('')
  const [rightTab, setRightTab] = useState<'inspector' | 'rules'>('inspector')
  const [mobilePane, setMobilePane] = useState<'builder' | 'preview' | 'inspector'>('preview')
  const timerRef = useRef<number | undefined>(undefined)

  useEffect(() => {
    const stored = loadStoredSchema()
    if (stored) {
      setSchema(stored)
      setSelectedFieldId(stored.pages[0]?.fields[0]?.id ?? null)
    }
    setHydrated(true)
  }, [])

  useEffect(() => {
    if (hydrated) saveSchema(schema)
  }, [schema, hydrated])

  useEffect(() => () => window.clearTimeout(timerRef.current), [])

  const flash = (message: string) => {
    setStatus(message)
    window.clearTimeout(timerRef.current)
    timerRef.current = window.setTimeout(() => setStatus(''), 2500)
  }

  const currentPage = () => schema.pages[pageIndex] ?? schema.pages[0]
  const selectedField = (): FormField | null =>
    currentPage()?.fields.find((field) => field.id === selectedFieldId) ?? null

  const handleImport = async (file: File) => {
    const parsed = parseSchema(await file.text())
    if (!parsed) {
      flash('JSON tidak valid: butuh properti "pages"')
      return
    }
    setSchema(parsed)
    setPageIndex(0)
    setSelectedFieldId(parsed.pages[0]?.fields[0]?.id ?? null)
    flash('Schema berhasil diimport')
  }

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(codeSnippet(schema, snippetTarget))
      flash(`Kode ${targetLabel(snippetTarget)} dicopy`)
    } catch {
      flash('Gagal copy ke clipboard')
    }
  }

  const handleReset = () => {
    if (!window.confirm('Reset studio ke schema default?')) return
    const next = structuredClone(defaultSchema)
    setSchema(next)
    setPageIndex(0)
    setSelectedFieldId(next.pages[0]?.fields[0]?.id ?? null)
  }

  const page = currentPage()
  if (!page) return null

  const totalFields = schema.pages.reduce((sum, item) => sum + item.fields.length, 0)
  const rulesCount = schema.rules?.length ?? 0

  return (
    <styled.div
      display="flex"
      flexDirection="column"
      h={{ base: 'auto', lg: 'var(--studio-height, 100dvh)' }}
      minH={{ base: 'var(--studio-height, 100dvh)', lg: '0' }}
      bg="bg.subtle"
    >
      <StudioHeader
        schema={schema}
        snippetTarget={snippetTarget}
        status={status}
        totalFields={totalFields}
        rulesCount={rulesCount}
        onImport={(file) => void handleImport(file)}
        onExport={() => downloadSchema(schema)}
        onCopy={() => void handleCopy()}
        onReset={handleReset}
      />

      <Flex
        display={{ base: 'flex', lg: 'none' }}
        px="3"
        py="2"
        bg="bg.default"
        borderBottomWidth="1px"
        borderColor="border.default"
      >
        <Tabs.Root
          value={mobilePane}
          onValueChange={(details) => setMobilePane(details.value as 'builder' | 'preview' | 'inspector')}
          variant="enclosed"
          size="sm"
          w="full"
        >
          <Tabs.List w="full">
            <Tabs.Trigger value="builder" flex="1" justifyContent="center">
              Builder
            </Tabs.Trigger>
            <Tabs.Trigger value="preview" flex="1" justifyContent="center">
              Preview
            </Tabs.Trigger>
            <Tabs.Trigger value="inspector" flex="1" justifyContent="center">
              Inspector
            </Tabs.Trigger>
            <Tabs.Indicator />
          </Tabs.List>
        </Tabs.Root>
      </Flex>

      <Grid
        flex="1"
        minH="0"
        gridTemplateColumns={{ base: '1fr', lg: '296px minmax(0, 1fr) 356px' }}
        overflow={{ base: 'visible', lg: 'hidden' }}
      >
        <styled.aside
          display={{ base: mobilePane === 'builder' ? 'flex' : 'none', lg: 'flex' }}
          flexDirection="column"
          overflow="auto"
          p="3"
          bg="bg.default"
          borderRightWidth={{ base: '0', lg: '1px' }}
          borderColor="border.default"
        >
          <FormPanel
            schema={schema}
            pageIndex={pageIndex}
            selectedFieldId={selectedFieldId}
            onSelectPage={(index) => {
              setPageIndex(index)
              setSelectedFieldId(schema.pages[index]?.fields[0]?.id ?? null)
            }}
            onAddPage={() => {
              const nextPage = createPage(schema)
              setSchema({ ...schema, pages: [...schema.pages, nextPage] })
              setPageIndex(schema.pages.length)
              setSelectedFieldId(null)
            }}
            onRemovePage={() => {
              if (schema.pages.length <= 1) return
              setSchema(removePage(schema, pageIndex))
              setPageIndex(Math.min(pageIndex, schema.pages.length - 2))
              setSelectedFieldId(null)
            }}
            onUpdatePage={(index, title) => setSchema(updatePage(schema, index, { title }))}
            onAddField={(type) => {
              const result = addField(schema, pageIndex, type)
              setSchema(result.schema)
              setSelectedFieldId(result.fieldId)
              setRightTab('inspector')
            }}
            onSelectField={(id) => {
              setSelectedFieldId(id)
              setRightTab('inspector')
            }}
            onMoveField={(id, direction) => setSchema(moveField(schema, pageIndex, id, direction))}
            onRemoveField={(id) => {
              setSchema(removeField(schema, pageIndex, id))
              if (selectedFieldId === id) setSelectedFieldId(null)
            }}
            onUpdateSchema={(patch) => setSchema({ ...schema, ...patch })}
            onApplyTemplate={(template) => {
              const next = applyTemplate(schema, template)
              setSchema(next)
              setPageIndex(0)
              setSelectedFieldId(next.pages[0]?.fields[0]?.id ?? null)
            }}
          />
        </styled.aside>

        <styled.div
          display={{ base: mobilePane === 'preview' ? 'flex' : 'none', lg: 'flex' }}
          flexDirection="column"
          minW="0"
          minH="0"
        >
          <PreviewPane schema={schema} activePageTitle={page.title || `Halaman ${pageIndex + 1}`} />
        </styled.div>

        <styled.aside
          display={{ base: mobilePane === 'inspector' ? 'flex' : 'none', lg: 'flex' }}
          flexDirection="column"
          overflow="hidden"
          bg="bg.default"
          borderLeftWidth={{ base: '0', lg: '1px' }}
          borderColor="border.default"
        >
          <styled.div p="3" pb="0">
            <Tabs.Root
              value={rightTab}
              onValueChange={(details) => setRightTab(details.value as 'inspector' | 'rules')}
              variant="enclosed"
              size="sm"
              w="full"
            >
              <Tabs.List w="full">
                <Tabs.Trigger value="inspector" flex="1" justifyContent="center">
                  Properti
                </Tabs.Trigger>
                <Tabs.Trigger value="rules" flex="1" justifyContent="center">
                  Logic Rules{rulesCount > 0 ? ` (${rulesCount})` : ''}
                </Tabs.Trigger>
                <Tabs.Indicator />
              </Tabs.List>
            </Tabs.Root>
          </styled.div>

          <styled.div flex="1" minH="0" overflow="auto" p="3">
            {rightTab === 'inspector' ? (
              <FieldInspector
                field={selectedField()}
                onChange={(patch) => {
                  const field = selectedField()
                  if (!field) return
                  setSchema(updateField(schema, pageIndex, field.id, patch))
                }}
              />
            ) : (
              <RulesEditor
                schema={schema}
                onAdd={() => setSchema({ ...schema, rules: [...(schema.rules ?? []), createRule(schema)] })}
                onUpdate={(ruleId: string, patch: Partial<LogicRule>) => setSchema(updateRule(schema, ruleId, patch))}
                onRemove={(ruleId) => setSchema(removeRule(schema, ruleId))}
              />
            )}
          </styled.div>
        </styled.aside>
      </Grid>
    </styled.div>
  )
}
