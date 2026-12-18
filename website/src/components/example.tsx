import { existsSync } from 'node:fs'
import { readFile } from 'node:fs/promises'
import { extname, join } from 'node:path'
import { Match } from 'effect'
import { css, cx } from 'styled-system/css'
import { Stack } from 'styled-system/jsx'
import type { SupportedLang } from '~/lib/shiki-client'
import { getFramework } from '~/lib/frameworks'
import { getRepoRoot } from '~/lib/repo-root'
import { getServerContext } from '~/lib/server-context'
import { CollapsibleCode } from './collapsible-code'
import { ComponentPreview } from './component-preview'
import { ExampleCodeTabs } from './example-code'
import { ExamplePreview } from './example-preview'

interface Props {
  id: string
  component?: string
  preview?: string
}

// ponytail: tailwind-only components have no headless preview registry; map to docs demos.
const COMPONENT_PREVIEWS: Record<string, Record<string, string>> = {
  'sidebar-menu': {
    basic: 'SidebarMenu',
    logo: 'SidebarMenuLogo',
    mini: 'SidebarMenuMini',
    'toggle-mini': 'SidebarMenuToggleMini',
    bottom: 'SidebarMenuBottom',
    group: 'SidebarMenuGroup',
  },
}

export const Example = async (props: Props) => {
  const serverContext = getServerContext()
  const component = props.component ?? serverContext.component

  const framework = await getFramework()
  const { code, lang, localFiles } = await fetchFrameworkCode(framework, component, props.id)
  const cssModules = await fetchCssModulesFromCode(code)
  const preview = props.preview ?? (component ? COMPONENT_PREVIEWS[component]?.[props.id] : undefined)
  const hasPreview = !preview && component ? exampleExists(component, props.id) : false

  return (
    <Stack gap="0" className={cx('not-prose', css({ '& > .example-preview-scope': { borderBottomRadius: '0' } }))}>
      {preview ? (
        <ComponentPreview id={preview} embedded />
      ) : (
        hasPreview && component && <ExamplePreview component={component} example={props.id} />
      )}
      <CollapsibleCode>
        <ExampleCodeTabs
          code={code}
          lang={lang}
          cssModules={cssModules}
          localFiles={localFiles}
          meta={{
            id: props.id,
            component,
            framework,
          }}
        />
      </CollapsibleCode>
    </Stack>
  )
}

export const ExampleCode = async (props: Props) => {
  const serverContext = getServerContext()
  const component = props.component ?? serverContext.component

  const framework = await getFramework()
  const { code, lang, localFiles } = await fetchFrameworkCode(framework, component, props.id)
  const cssModules = await fetchCssModulesFromCode(code)

  return (
    <ExampleCodeTabs
      code={code}
      lang={lang}
      cssModules={cssModules}
      localFiles={localFiles}
      meta={{
        id: props.id,
        component,
        framework,
      }}
    />
  )
}

const getExamplePath = (component: string) =>
  Match.value(component).pipe(
    Match.when(
      () => ['progress-circular', 'progress-linear'].includes(component),
      () => `components/progress/examples/${component.split('-')[1]}`,
    ),
    Match.when(
      () => ['environment', 'hotkeys', 'interaction', 'locale'].includes(component),
      () => `providers/${component}/examples`,
    ),
    Match.orElse(() => `components/${component}/examples`),
  )

const cleanExampleCode = (content: string) =>
  content.replaceAll(/from '\.\/icons'/g, `from 'lucide-vue-next'`).replace(/.*@ts-expect-error.*\n/g, '')

const getExtension = (framework: string) =>
  Match.value(framework).pipe(
    Match.when('vue', () => 'vue'),
    Match.orElse(() => 'tsx'),
  )

const getSrcPath = () => 'src'

const LOCAL_IMPORT_RE = /from\s+['"](\.\/[\w./-]+)['"]/g

/**
 * Examples that need a wrapper (a provider around the demo, say) import a sibling file.
 * Showing only the entry file would hide the part that matters, so follow those imports
 * and return each one to render as its own tab.
 */
const readLocalFiles = async (dir: string, entryCode: string) => {
  const files: Record<string, string> = {}

  const visit = async (code: string, depth: number) => {
    if (depth > 3) return

    for (const [, specifier] of code.matchAll(LOCAL_IMPORT_RE)) {
      const request = specifier.slice(2)
      if (request.endsWith('.css') || request.endsWith('.json')) continue

      const candidates = extname(request) ? [request] : [`${request}.tsx`, `${request}.ts`]
      const name = candidates.find((candidate) => existsSync(join(dir, candidate)))
      if (!name || files[name]) continue

      const content = await readFile(join(dir, name), 'utf-8')
      files[name] = cleanExampleCode(content)
      await visit(content, depth + 1)
    }
  }

  await visit(entryCode, 0)
  return files
}

export const frameworkExample = async (
  framework: string,
  component: string,
  id: string,
): Promise<{ code: string; extension: string; dir: string }> => {
  const extension = getExtension(framework)
  const fileName = [id, extension].join('.')
  const dirs = [
    join(getRepoRoot(), 'packages', framework, getSrcPath(), getExamplePath(component)),
    join(getRepoRoot(), 'packages', `${framework}-tailwind`, 'src', component, 'examples'),
  ]

  let content = 'Example not found'
  let dir = dirs[0]
  for (const candidate of dirs) {
    try {
      content = await readFile(join(candidate, fileName), 'utf-8')
      dir = candidate
      break
    } catch {
      // Try the next package layout.
    }
  }

  return { code: cleanExampleCode(content), extension, dir }
}

const fetchFrameworkCode = async (
  framework: string,
  component: string | undefined,
  id: string,
): Promise<{ code: string; lang: SupportedLang; localFiles: Record<string, string> }> => {
  if (!component) return { code: 'Example not found', lang: 'tsx', localFiles: {} }

  const { code, extension, dir } = await frameworkExample(framework, component, id)
  const localFiles = await readLocalFiles(dir, code)
  return { code, lang: extension as SupportedLang, localFiles }
}

/**
 * Check if a React example file exists (server-side only)
 */
function exampleExists(component: string, id: string): boolean {
  const examplePath = Match.value(component).pipe(
    Match.when(
      () => ['progress-circular', 'progress-linear'].includes(component),
      () => `components/progress/examples/${component.split('-')[1]}`,
    ),
    Match.when(
      () => ['environment', 'hotkeys', 'interaction', 'locale'].includes(component),
      () => `providers/${component}/examples`,
    ),
    Match.orElse(() => `components/${component}/examples`),
  )

  const filePath = join(getRepoRoot(), 'packages', 'react', 'src', examplePath, `${id}.tsx`)
  return existsSync(filePath)
}

/**
 * Extract CSS module import paths from example code
 */
function extractCssModuleImports(code: string): string[] {
  const importRegex = /from\s+['"]styles\/([^'"]+\.module\.css)['"]/g
  const matches = code.matchAll(importRegex)
  const imports = Array.from(matches, (match) => match[1])
  return [...new Set(imports)]
}

/**
 * Fetch CSS modules used by an example (single code string)
 */
const fetchCssModulesFromCode = async (code: string): Promise<Record<string, string>> => {
  const cssModules: Record<string, string> = {}
  const modulesPath = join(getRepoRoot(), '.storybook', 'modules')

  // Extract CSS module imports from code
  const imports = extractCssModuleImports(code)

  // Load each CSS module
  for (const moduleName of imports) {
    const filePath = join(modulesPath, moduleName)
    if (existsSync(filePath)) {
      cssModules[moduleName] = await readFile(filePath, 'utf-8')
    }
  }

  // Always include base styles (theme + global + utilities)
  const themeFile = join(modulesPath, 'theme.css')
  const globalFile = join(modulesPath, 'global.css')
  const utilitiesFile = join(modulesPath, 'utilities.css')

  if (existsSync(themeFile)) {
    cssModules['theme.css'] = await readFile(themeFile, 'utf-8')
  }
  if (existsSync(globalFile)) {
    // Strip the @import line since utilities is loaded separately
    const globalContent = await readFile(globalFile, 'utf-8')
    cssModules['global.css'] = globalContent.replace(/@import\s+['"]\.\/utilities\.css['"];?\s*/g, '')
  }
  if (existsSync(utilitiesFile)) {
    cssModules['utilities.css'] = await readFile(utilitiesFile, 'utf-8')
  }

  return cssModules
}
