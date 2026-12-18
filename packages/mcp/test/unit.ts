import assert from 'node:assert/strict'
import { mkdtempSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { detectFramework } from '../src/lib/detect-framework.js'
import { buildThemeCss, themes } from '../src/lib/themes.js'
import { buildDetectArgs, parseDetectOutput, resolveDetectorCommand, validateScanPaths } from '../src/lib/unslop.js'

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

const fakeDetectDir = mkdtempSync(join(tmpdir(), 'kedata-unslop-'))
const fakeDetect = join(fakeDetectDir, 'detect.js')
writeFileSync(fakeDetect, '// fake detector')

const fromEnv = resolveDetectorCommand({ UNSLOP_DETECT_PATH: fakeDetect }, '/nope')
assert.equal(fromEnv.source, fakeDetect)
assert.throws(() => resolveDetectorCommand({ UNSLOP_DETECT_PATH: '/missing/detect.js' }, '/nope'))

const homeWithSkill = mkdtempSync(join(tmpdir(), 'kedata-home-'))
const skillDetect = join(homeWithSkill, '.agents', 'skills', 'unslop-anything', 'scripts', 'detect.js')
assert.equal(
  resolveDetectorCommand({}, homeWithSkill, () => false).source,
  'npx:unslop-anything',
  'fallback ke npx jika skill tidak terpasang',
)
assert.equal(
  resolveDetectorCommand({}, homeWithSkill, (p) => p === skillDetect).source,
  skillDetect,
  'ambil detect.js dari ~/.agents/skills',
)

assert.deepEqual(validateScanPaths([fakeDetectDir]), [fakeDetectDir])
assert.throws(() => validateScanPaths(['   ']))
assert.throws(() => validateScanPaths([join(fakeDetectDir, 'does-not-exist')]))

assert.deepEqual(
  buildDetectArgs(
    {
      paths: [fakeDetectDir],
      platform: 'web',
      failOn: 'noticeable',
      ignore: ['generic-font', ''],
      includeTests: true,
    },
    [fakeDetectDir],
  ),
  [
    '--json',
    '--platform',
    'web',
    '--fail-on',
    'noticeable',
    '--ignore',
    'generic-font',
    '--include-tests',
    fakeDetectDir,
  ],
)

const cleanParsed = parseDetectOutput(
  JSON.stringify({ version: 1, filesScanned: 3, unreadable: [], skipped: [], findings: [] }),
  0,
  fakeDetect,
)
assert.equal(cleanParsed.passed, true)
assert.equal(cleanParsed.totalFindings, 0)

const finding = (severity: 'critical' | 'noticeable' | 'minor') => ({
  rule: `rule-${severity}`,
  family: 'layout',
  severity,
  file: 'src/App.tsx',
  line: 10,
  snippet: '<div />',
  message: 'msg',
  fix: 'fix',
})

const dirtyParsed = parseDetectOutput(
  JSON.stringify({
    version: 1,
    filesScanned: 2,
    unreadable: [],
    skipped: [],
    findings: [finding('critical'), finding('noticeable'), finding('minor')],
  }),
  2,
  fakeDetect,
  2,
)
assert.equal(dirtyParsed.passed, false)
assert.equal(dirtyParsed.exitCode, 2)
assert.equal(dirtyParsed.totalFindings, 3)
assert.equal(dirtyParsed.truncated, true)
assert.equal(dirtyParsed.findings.length, 2)
assert.deepEqual(dirtyParsed.countsBySeverity, { critical: 1, noticeable: 1, minor: 1 })
const incompleteParsed = parseDetectOutput(
  JSON.stringify({
    version: 1,
    filesScanned: 0,
    unreadable: ['src/App.tsx'],
    skipped: [],
    findings: [],
  }),
  1,
  fakeDetect,
)
assert.equal(incompleteParsed.passed, false)
assert.equal(incompleteParsed.exitCode, 1)
assert.deepEqual(incompleteParsed.unreadable, ['src/App.tsx'])
assert.throws(() => parseDetectOutput('{}', 3, fakeDetect))
assert.throws(() => parseDetectOutput('not-json', 0, fakeDetect))

console.log('ok: unit unslop helper')
