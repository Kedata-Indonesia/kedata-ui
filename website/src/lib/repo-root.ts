import { existsSync } from 'node:fs'
import { join } from 'node:path'

/** Repo root holds both the website and the package sources examples are read from. */
const hasRepoLayout = (dir: string) => existsSync(join(dir, 'packages')) && existsSync(join(dir, 'website'))

/**
 * Next runs with cwd = website/ under `pnpm dev`, but cwd = repo root under
 * `next start website` (Docker). Resolve the root instead of assuming either.
 */
export const getRepoRoot = (): string => {
  const cwd = process.cwd()
  const root = [cwd, join(cwd, '..')].find(hasRepoLayout)

  if (!root) throw new Error(`Cannot locate repo root from ${cwd}`)
  return root
}
