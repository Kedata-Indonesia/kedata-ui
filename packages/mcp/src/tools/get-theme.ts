import { z } from 'zod'
import { buildThemeCss, themes } from '../lib/themes.js'
import type { Tool } from '../lib/types.js'

export const getThemeTool: Tool = {
  name: 'get_theme',
  description: [
    'Get a Kedata UI theme preset: palette overrides per semantic family plus ready-to-use CSS.',
    'Use kedata-default when the user did not request a specific theme.',
  ].join(' '),
  async exec(server, { name, description }) {
    server.registerTool(
      name,
      {
        description,
        inputSchema: {
          id: z.string().min(1).describe('Theme preset id from list_themes.'),
        },
      },
      async ({ id }) => {
        const theme = themes.find((item) => item.id === id)
        if (!theme) {
          return { content: [{ type: 'text', text: `Unknown theme: ${id}` }], isError: true }
        }

        return {
          content: [
            {
              type: 'text',
              text: JSON.stringify(
                { id: theme.id, name: theme.name, description: theme.description, colors: theme.colors },
                null,
                2,
              ),
            },
            {
              type: 'text',
              text: `Add class "theme-${theme.id}" on the app root and include this CSS:\n\n${buildThemeCss(theme)}`,
            },
          ],
        }
      },
    )
  },
}
