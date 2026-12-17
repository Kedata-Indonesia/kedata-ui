'use client'
import { ChevronDownIcon, ChevronUpIcon, MonitorIcon, RotateCcwIcon, SmartphoneIcon } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { Button } from '~/components/ui/button'
import { IconButton } from '~/components/ui/icon-button'
import { Box, Flex, styled } from 'styled-system/jsx'
import { mountForm, type FormRendererHandle } from './form-core'
import type { FormSchemaInput, FormValues } from './form-core'

interface Props {
  schema: FormSchemaInput
  activePageTitle?: string
}

const CodeBlock = ({ children }: { children: string }) => (
  <styled.pre
    m="0"
    bg="gray.a12"
    color="gray.a1"
    p="3"
    borderRadius="l2"
    fontSize="xs"
    fontFamily="mono"
    overflow="auto"
    maxHeight="160px"
  >
    {children}
  </styled.pre>
)

export const PreviewPane = (props: Props) => {
  const { schema } = props
  const hostRef = useRef<HTMLDivElement>(null)
  const handleRef = useRef<FormRendererHandle | null>(null)
  const [values, setValues] = useState<FormValues>({})
  const [submitted, setSubmitted] = useState<FormValues | null>(null)
  const [viewport, setViewport] = useState<'desktop' | 'compact'>('desktop')
  const [showValues, setShowValues] = useState(false)
  const latestSchema = useRef(schema)
  latestSchema.current = schema

  const mount = useCallback((initialSchema: FormSchemaInput) => {
    const host = hostRef.current
    if (!host) return
    handleRef.current = mountForm(host, {
      schema: initialSchema,
      onChange: (next) => setValues(next),
      onSubmit: (next) => {
        setValues(next)
        setSubmitted(next)
      },
    })
  }, [])

  useEffect(() => {
    mount(latestSchema.current)
    return () => {
      handleRef.current?.destroy()
      handleRef.current = null
    }
  }, [mount])

  useEffect(() => {
    handleRef.current?.updateSchema(schema)
  }, [schema])

  const reset = () => {
    handleRef.current?.destroy()
    handleRef.current = null
    setValues({})
    setSubmitted(null)
    mount(schema)
  }

  const valueCount = Object.keys(values).length

  return (
    <styled.main flex="1" minW="0" minH="0" display="flex" flexDirection="column" overflow="hidden">
      <Flex
        px="4"
        py="2"
        bg="bg.default"
        borderBottomWidth="1px"
        borderColor="border.default"
        justify="space-between"
        align="center"
        gap="2"
      >
        <Flex align="center" gap="2" minW="0">
          <styled.span
            fontWeight="semibold"
            fontSize="xs"
            textTransform="uppercase"
            letterSpacing="wider"
            color="fg.muted"
          >
            Live Preview
          </styled.span>
          {props.activePageTitle && (
            <styled.span
              fontSize="xs"
              color="fg.default"
              px="2"
              py="0.5"
              borderRadius="l1"
              bg="gray.a3"
              truncate
              maxW="180px"
            >
              {props.activePageTitle}
            </styled.span>
          )}
        </Flex>
        <Flex align="center" gap="1.5">
          <Flex p="0.5" borderRadius="l2" borderWidth="1px" borderColor="border.default" bg="bg.subtle" gap="0.5">
            <IconButton
              size="xs"
              variant={viewport === 'desktop' ? 'solid' : 'ghost'}
              aria-label="Tampilan desktop"
              title="Desktop (720px)"
              onClick={() => setViewport('desktop')}
            >
              <MonitorIcon size={12} />
            </IconButton>
            <IconButton
              size="xs"
              variant={viewport === 'compact' ? 'solid' : 'ghost'}
              aria-label="Tampilan compact"
              title="Compact (420px)"
              onClick={() => setViewport('compact')}
            >
              <SmartphoneIcon size={12} />
            </IconButton>
          </Flex>
          <Button size="xs" variant="outline" onClick={reset}>
            <RotateCcwIcon size={12} />
            Reset preview
          </Button>
        </Flex>
      </Flex>

      <styled.div
        flex="1"
        minH="0"
        overflow="auto"
        p={{ base: '4', md: '6' }}
        style={{
          backgroundImage: 'radial-gradient(var(--colors-gray-a4) 1px, transparent 1px)',
          backgroundSize: '16px 16px',
        }}
      >
        <Box
          mx="auto"
          w="full"
          maxW={viewport === 'desktop' ? '720px' : '420px'}
          transition="max-width 200ms ease"
          bg="bg.default"
          borderWidth="1px"
          borderColor="border.default"
          borderRadius="l3"
          p={{ base: '4', md: '6' }}
          shadow="xs"
        >
          <Box ref={hostRef} />
        </Box>
      </styled.div>

      <Flex direction="column" bg="bg.default" borderTopWidth="1px" borderColor="border.default">
        <Flex
          px="4"
          py="2"
          justify="space-between"
          align="center"
          cursor="pointer"
          onClick={() => setShowValues((prev) => !prev)}
        >
          <Flex align="center" gap="2">
            <styled.span fontSize="xs" fontWeight="semibold" color="fg.muted">
              Values JSON
            </styled.span>
            <styled.span
              fontSize="2xs"
              fontFamily="mono"
              px="1.5"
              py="0.5"
              borderRadius="l1"
              bg="gray.a3"
              color="fg.muted"
              fontVariantNumeric="tabular-nums"
            >
              {valueCount} key
            </styled.span>
            {submitted && (
              <styled.span
                fontSize="2xs"
                fontWeight="medium"
                px="1.5"
                py="0.5"
                borderRadius="l1"
                bg="colorPalette.a3"
                color="colorPalette.text"
              >
                Submitted
              </styled.span>
            )}
          </Flex>
          <IconButton size="xs" variant="ghost" aria-label={showValues ? 'Tutup Values JSON' : 'Buka Values JSON'}>
            {showValues ? <ChevronDownIcon size={14} /> : <ChevronUpIcon size={14} />}
          </IconButton>
        </Flex>
        {showValues && (
          <Flex direction="column" gap="2" px="4" pb="3">
            <CodeBlock>{JSON.stringify(values, null, 2)}</CodeBlock>
            {submitted && (
              <Flex direction="column" gap="1">
                <styled.strong fontSize="xs">Submitted</styled.strong>
                <CodeBlock>{JSON.stringify(submitted, null, 2)}</CodeBlock>
              </Flex>
            )}
          </Flex>
        )}
      </Flex>
    </styled.main>
  )
}
