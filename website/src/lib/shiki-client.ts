'use client'

import { transformerNotationHighlight } from '@shikijs/transformers'
import type { HighlighterCore } from 'shiki/core'

let highlighterPromise: Promise<HighlighterCore> | null = null
const loadedLangs = new Set<SupportedLang>()

export type SupportedLang = 'tsx' | 'vue' | 'typescript' | 'javascript' | 'bash' | 'json' | 'css'

const langLoaders: Record<SupportedLang, () => Promise<{ default: unknown }>> = {
  typescript: () => import('@shikijs/langs/typescript'),
  tsx: () => import('@shikijs/langs/tsx'),
  vue: () => import('@shikijs/langs/vue'),
  json: () => import('@shikijs/langs/json'),
  bash: () => import('@shikijs/langs/bash'),
  css: () => import('@shikijs/langs/css'),
  javascript: () => import('@shikijs/langs/javascript'),
}

async function createHighlighter(): Promise<HighlighterCore> {
  const [{ createHighlighterCore }, { createJavaScriptRegexEngine }, theme] = await Promise.all([
    import('shiki/core'),
    import('shiki/engine/javascript'),
    import('@shikijs/themes/github-dark-default'),
  ])

  return createHighlighterCore({
    themes: [theme.default],
    langs: [],
    engine: createJavaScriptRegexEngine(),
  })
}

function getClientHighlighter(): Promise<HighlighterCore> {
  if (!highlighterPromise) {
    highlighterPromise = createHighlighter()
  }
  return highlighterPromise
}

export async function highlightCode(code: string, lang: SupportedLang): Promise<string> {
  const highlighter = await getClientHighlighter()

  if (!loadedLangs.has(lang)) {
    const mod = await langLoaders[lang]()
    await highlighter.loadLanguage(mod.default as never)
    loadedLangs.add(lang)
  }

  return highlighter.codeToHtml(code, {
    lang,
    theme: 'github-dark-default',
    transformers: [transformerNotationHighlight()],
  })
}
