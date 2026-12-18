import { createRequire } from 'node:module'
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js'

// Keep serverInfo.version in sync with the published package version.
const { version } = createRequire(import.meta.url)('../package.json') as { version: string }

export const server = new McpServer(
  {
    name: 'kedata-ui',
    version,
  },
  {
    instructions: [
      'Kedata UI design system enforcement:',
      '1. Call get_design_rules before generating any UI code; its rules are mandatory.',
      '2. Use only Kedata UI components from list_components; never hand-roll replacements.',
      '3. Use the styled layer (@kedataindo/{react,solid,vue}-tailwind) and @kedataindo/slots tv definitions.',
      '4. Colors/typography/spacing/radius come from @kedataindo/tailwind tokens and',
      '   bg-palette-*/text-palette-*/border-palette-* utilities. No arbitrary hex.',
      '5. Support dark mode via .dark variants/darkable prop.',
      '6. For styling and animation, read get_component_props, styling_guide, and docs',
      '   guides/styling + guides/animation. Animate via data-scope/data-part/data-state',
      '   and exposed CSS variables; keep exit animations working.',
      '7. Before generating UI, call get_setup_options and ask the user to choose a framework',
      '   (react/vue/solid) and a theme preset. Do not auto-pick silently; only omit framework',
      '   (auto-detect from package.json) when the user says to auto-detect.',
      '8. After the user chooses, call get_theme for the palette CSS and pass the chosen',
      '   framework to component tools.',
      '9. After generating or modifying UI code, run audit_ui on changed paths to catch UX/a11y/slop issues.',
    ].join('\n'),
  },
)
