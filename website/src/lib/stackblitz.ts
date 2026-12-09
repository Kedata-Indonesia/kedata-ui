import { openInStackblitzReact } from './stackblitz-react'
import { openInStackblitzSolid } from './stackblitz-solid'
import { openInStackblitzVue } from './stackblitz-vue'

export type Framework = 'react' | 'solid' | 'vue'

export interface StackblitzOptions {
  code: string
  cssModules: Record<string, string>
  /** Sibling files the example imports, written next to `App` in the generated project. */
  localFiles?: Record<string, string>
  id: string
  component: string
}

const handlers: Record<Framework, (opts: StackblitzOptions) => void> = {
  react: openInStackblitzReact,
  solid: openInStackblitzSolid,
  vue: openInStackblitzVue,
}

export const openInStackblitz = (framework: Framework, opts: StackblitzOptions): void => {
  handlers[framework]?.(opts)
}
