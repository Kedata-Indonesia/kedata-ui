export type Framework = 'react' | 'solid' | 'vue'

export interface StackblitzOptions {
  code: string
  cssModules: Record<string, string>
  /** Sibling files the example imports, written next to `App` in the generated project. */
  localFiles?: Record<string, string>
  id: string
  component: string
}

const handlers: Record<Framework, (opts: StackblitzOptions) => Promise<void>> = {
  react: async (opts) => (await import('./stackblitz-react')).openInStackblitzReact(opts),
  solid: async (opts) => (await import('./stackblitz-solid')).openInStackblitzSolid(opts),
  vue: async (opts) => (await import('./stackblitz-vue')).openInStackblitzVue(opts),
}

export const openInStackblitz = (framework: Framework, opts: StackblitzOptions): void => {
  void handlers[framework]?.(opts)
}
