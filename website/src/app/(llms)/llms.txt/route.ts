import { frameworks } from '~/lib/frameworks'
import { getPublicUrl } from '~/lib/public-url'
import { getSidebarGroups } from '~/lib/sidebar'

export const dynamic = 'force-static'

const LABELS: Record<string, string> = { react: 'React', solid: 'Solid', vue: 'Vue' }

const SUMMARY =
  'Kedata UI is a headless component library for building design systems. It ships the same accessible, unstyled components for React, Solid, and Vue, built on Zag.js state machines.'

export const GET = async () => {
  const pageUrl = (framework: string, slug: string) => `${getPublicUrl()}/llms.txt/${slug}?framework=${framework}`

  // one H1, first line, then H2 sections (see https://llmstxt.org)
  const intro = [
    '# Kedata UI',
    '',
    `> ${SUMMARY}`,
    '',
    'Every page exists once per framework. Links are prefixed with the framework they document.',
    '',
    '## Full documentation',
    '',
    ...frameworks.map(
      (f) => `- [llms-${f}.txt](${getPublicUrl()}/llms-${f}.txt): All ${LABELS[f]} documentation in one file`,
    ),
    '',
    `- A single page as markdown: \`${getPublicUrl()}/llms.txt/{slug}\`, for example [components/accordion](${getPublicUrl()}/llms.txt/components/accordion). Add \`?framework=vue\` to switch framework.`,
  ].join('\n')

  const section = (group: ReturnType<typeof getSidebarGroups>[number]) => {
    const links = group.items.flatMap((page) =>
      frameworks.map((f) => `- [${LABELS[f]}: ${page.title}](${pageUrl(f, page.slug)})`),
    )
    return `## ${group.title}\n\n${links.join('\n')}`
  }

  const content = [intro, ...getSidebarGroups().map(section)].join('\n\n')

  return new Response(content, {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  })
}
