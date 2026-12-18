'use client'

import type { ComponentType } from 'react'
import { getExample, hasExample as registryHasExample } from './example-registry'

/**
 * Check if an example exists
 */
export function hasExample(component: string, example: string): boolean {
  // Handle special cases for progress variants
  if (component === 'progress-circular') {
    return registryHasExample('progress', `circular/${example}`)
  }
  if (component === 'progress-linear') {
    return registryHasExample('progress', `linear/${example}`)
  }
  return registryHasExample(component, example)
}

/**
 * Load an example component lazily
 */
export function loadExample(component: string, example: string): Promise<ComponentType | null> {
  // Handle special cases for progress variants
  if (component === 'progress-circular') {
    return getExample('progress', `circular/${example}`).then((c) => c ?? null)
  }
  if (component === 'progress-linear') {
    return getExample('progress', `linear/${example}`).then((c) => c ?? null)
  }
  return getExample(component, example).then((c) => c ?? null)
}
