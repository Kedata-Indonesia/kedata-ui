import { afterEach, expect } from 'vitest'
import { cleanup } from '@solidjs/testing-library'
import * as matchers from '@testing-library/jest-dom/matchers'

expect.extend(matchers)

class ResizeObserverMock {
  observe() {}
  unobserve() {}
  disconnect() {}
}

globalThis.ResizeObserver ??= ResizeObserverMock as never

afterEach(() => {
  cleanup()
})
