/// <reference types="@testing-library/jest-dom" />
import '@testing-library/jest-dom/vitest'
import * as matchers from 'vitest-axe/matchers'
import { expect } from 'vitest'
import type { TestingLibraryMatchers } from '@testing-library/jest-dom/matchers'
import type { AxeMatchers } from 'vitest-axe/matchers'

declare module 'vitest' {
  interface Matchers<R extends void | Promise<void> = void | Promise<void>, T = unknown>
    extends TestingLibraryMatchers<any, T>, AxeMatchers {}
}

expect.extend(matchers)
import ResizeObserver from 'resize-observer-polyfill'
import { vi } from 'vitest'

global.document.execCommand = () => true
global.ResizeObserver = ResizeObserver
global.URL.createObjectURL = () => 'https://i.pravatar.cc/300'
global.URL.revokeObjectURL = () => {}
global.Element.prototype.scrollIntoView = () => {
  // no-op
}

let now = 1000
vi.spyOn(globalThis.performance, 'now').mockImplementation(() => now)

// Create a more robust requestAnimationFrame stub
const rafCallbacks = new Map<number, FrameRequestCallback>()
let rafId = 1

vi.stubGlobal('requestAnimationFrame', (fn: FrameRequestCallback) => {
  const id = rafId++
  rafCallbacks.set(id, fn)
  now += 16
  setTimeout(() => {
    const callback = rafCallbacks.get(id)
    if (callback) {
      rafCallbacks.delete(id)
      callback(now)
    }
  }, 0)
  return id
})

vi.stubGlobal('cancelAnimationFrame', (id: number) => {
  rafCallbacks.delete(id)
})

Object.defineProperty(window, 'navigator', {
  value: {
    clipboard: {
      writeText: vi.fn(),
    },
  },
})

Element.prototype.scrollTo = () => {
  // no-op
}

class IntersectionObserverMock {
  observe = vi.fn()
  disconnect = vi.fn()
  unobserve = vi.fn()
  takeRecords = vi.fn()
}

vi.stubGlobal('IntersectionObserver', IntersectionObserverMock)
