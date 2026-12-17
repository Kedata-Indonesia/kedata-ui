'use client'
import { CheckIcon, CopyIcon, DownloadIcon, RotateCcwIcon, SlidersHorizontalIcon, UploadIcon } from 'lucide-react'
import { useRef } from 'react'
import { Button } from '~/components/ui/button'
import { IconButton } from '~/components/ui/icon-button'
import { Input } from '~/components/ui/input'
import { Flex, styled } from 'styled-system/jsx'
import { targetLabel, type SnippetTarget } from './export'
import type { FormSchemaInput } from './form-core'

interface Props {
  schema: FormSchemaInput
  snippetTarget: SnippetTarget
  status: string
  totalFields: number
  rulesCount: number
  onImport: (file: File) => void
  onExport: () => void
  onCopy: () => void
  onReset: () => void
}

export const StudioHeader = (props: Props) => {
  const { schema, snippetTarget, status } = props
  const fileRef = useRef<HTMLInputElement>(null)

  return (
    <Flex
      px="4"
      py="2.5"
      borderBottomWidth="1px"
      borderColor="border.default"
      bg="bg.default"
      align="center"
      justify="space-between"
      gap="3"
      wrap="wrap"
    >
      <Flex align="center" gap="2.5" minW="0">
        <styled.div
          w="7"
          h="7"
          borderRadius="l2"
          bg="colorPalette.a3"
          color="colorPalette.text"
          display="flex"
          alignItems="center"
          justifyContent="center"
          flexShrink="0"
        >
          <SlidersHorizontalIcon size={14} />
        </styled.div>
        <Flex direction="column" minW="0">
          <Flex align="center" gap="2">
            <styled.span fontSize="sm" fontWeight="semibold" truncate maxW="240px">
              {schema.title || 'Untitled Form'}
            </styled.span>
            <styled.span
              fontSize="2xs"
              fontWeight="medium"
              px="1.5"
              py="0.5"
              borderRadius="l1"
              bg="gray.a3"
              color="fg.muted"
            >
              {targetLabel(snippetTarget)}
            </styled.span>
          </Flex>
          <styled.span fontSize="xs" color="fg.muted" fontVariantNumeric="tabular-nums">
            {schema.pages.length} halaman · {props.totalFields} field · {props.rulesCount} aturan
          </styled.span>
        </Flex>
      </Flex>

      <Flex align="center" gap="1.5" wrap="wrap">
        {status && (
          <Flex
            align="center"
            gap="1"
            px="2"
            py="1"
            borderRadius="l2"
            bg="colorPalette.a3"
            color="colorPalette.text"
            fontSize="xs"
            fontWeight="medium"
          >
            <CheckIcon size={12} />
            <span>{status}</span>
          </Flex>
        )}
        <Button size="xs" variant="outline" onClick={() => fileRef.current?.click()}>
          <UploadIcon size={12} />
          Import
        </Button>
        <Button size="xs" variant="outline" onClick={props.onExport}>
          <DownloadIcon size={12} />
          Export
        </Button>
        <Button size="xs" variant="solid" onClick={props.onCopy}>
          <CopyIcon size={12} />
          Copy Kode
        </Button>
        <IconButton
          size="xs"
          variant="ghost"
          aria-label="Reset studio ke schema default"
          title="Reset studio"
          onClick={props.onReset}
        >
          <RotateCcwIcon size={13} />
        </IconButton>
      </Flex>

      <Input
        ref={fileRef}
        type="file"
        accept="application/json"
        display="none"
        onChange={(event) => {
          const file = event.target.files?.[0]
          event.target.value = ''
          if (file) props.onImport(file)
        }}
      />
    </Flex>
  )
}
