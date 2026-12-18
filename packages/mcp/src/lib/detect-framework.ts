import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { FRAMEWORKS, type Framework } from './types.js'

const FRAMEWORK_DEPS: [Framework, string][] = [
  ['vue', 'vue'],
  ['solid', 'solid-js'],
  ['react', 'react'],
]

// ponytail: cwd only, no lockfile/monorepo walk; add workspace search when
// the MCP is launched from a monorepo root.
export const detectFramework = (cwd: string = process.cwd()): Framework => {
  try {
    const pkg = JSON.parse(readFileSync(resolve(cwd, 'package.json'), 'utf8')) as {
      dependencies?: Record<string, string>
      devDependencies?: Record<string, string>
    }
    const deps = { ...pkg.dependencies, ...pkg.devDependencies }
    return FRAMEWORK_DEPS.find(([, dep]) => dep in deps)?.[0] ?? FRAMEWORKS[0]
  } catch {
    return FRAMEWORKS[0]
  }
}
