'use client'

import { Suspense, useEffect, useState } from 'react'
import type { ComponentType } from 'react'
import { Flex } from 'styled-system/jsx'
import { loadExample } from '~/lib/example-loader'
import './example-preview.css'

interface Props {
  component: string
  example: string
}

const LoadingSpinner = () => <div className="example-spinner" role="status" aria-label="Loading example" />

export const ExamplePreview = (props: Props) => {
  const { component, example } = props
  const [ExampleComponent, setExampleComponent] = useState<ComponentType | null>(null)

  useEffect(() => {
    let cancelled = false
    void loadExample(component, example).then((resolved) => {
      if (cancelled) return
      setExampleComponent(() => resolved)
    })
    return () => {
      cancelled = true
    }
  }, [component, example])

  return (
    <Flex
      minH={{ base: '32', md: '48' }}
      bg="bg.default"
      borderRadius="lg"
      borderWidth="1px"
      width="full"
      overflow={component === 'navigation-menu' ? 'visible' : 'hidden'}
      className="not-prose example-preview-scope"
    >
      <Flex justify="center" align="center" direction="column" flex="1" p={{ base: '4', md: '6' }} width="full">
        {ExampleComponent ? (
          <Suspense fallback={<LoadingSpinner />}>
            <ExampleComponent />
          </Suspense>
        ) : (
          <LoadingSpinner />
        )}
      </Flex>
    </Flex>
  )
}
