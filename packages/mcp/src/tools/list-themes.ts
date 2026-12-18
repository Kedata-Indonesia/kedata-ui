import { themes } from '../lib/themes.js'
import type { Tool } from '../lib/types.js'

export const listThemesTool: Tool = {
  name: 'list_themes',
  description: [
    'List available Kedata UI theme presets (preset combinations of color palettes).',
    'Pick a matching preset instead of asking the user to manually choose colors.',
  ].join(' '),
  async exec(server, { name, description }) {
    server.registerTool(name, { description }, async () => ({
      content: [
        {
          type: 'text',
          text: JSON.stringify(
            themes.map(({ id, name: themeName, description: themeDescription }) => ({
              id,
              name: themeName,
              description: themeDescription,
            })),
            null,
            2,
          ),
        },
      ],
    }))
  },
}
