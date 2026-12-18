import assert from 'node:assert/strict'
import { mkdtempSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { detectFramework } from '../src/lib/detect-framework.js'
import { buildThemeCss, themes } from '../src/lib/themes.js'

assert.deepEqual(
  themes.map((theme) => theme.id),
  ['kedata-default', 'violet', 'emerald', 'rose'],
  'theme ids',
)

const violet = themes.find((theme) => theme.id === 'violet')
assert.ok(violet, 'violet theme ada')
const css = buildThemeCss(violet)
assert.match(css, /\.theme-violet \.color-palette-primary \{/)
assert.match(css, /--tw-color-palette-500-rgb: 139, 92, 246;/)
assert.match(css, /\.theme-violet \.color-palette-info \{/)

const project = (dependencies: Record<string, string>) => {
  const dir = mkdtempSync(join(tmpdir(), 'kedata-mcp-'))
  writeFileSync(join(dir, 'package.json'), JSON.stringify({ dependencies }))
  return dir
}

assert.equal(detectFramework(project({ vue: '^3' })), 'vue')
assert.equal(detectFramework(project({ 'solid-js': '^1' })), 'solid')
assert.equal(detectFramework(project({ react: '^18' })), 'react')
assert.equal(detectFramework(mkdtempSync(join(tmpdir(), 'kedata-mcp-'))), 'react', 'fallback react')

console.log('ok: unit theme css + detectFramework')
