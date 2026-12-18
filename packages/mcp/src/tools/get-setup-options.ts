import { themes, type Theme } from '../lib/themes.js'
import { FRAMEWORKS } from '../lib/types.js'
import type { Tool } from '../lib/types.js'

const previewPalette = (colors: Theme['colors']) =>
  Object.fromEntries(
    Object.entries(colors).map(([family, shades]) => {
      const shade = shades['500']
      if (!shade) throw new Error(`Theme color "${family}" is missing shade 500`)
      return [family, shade]
    }),
  )

export const getSetupOptionsTool: Tool = {
  name: 'get_setup_options',
  description: [
    'Get setup choices before generating Kedata UI code: supported frameworks and theme presets',
    'with their color combinations. Ask the user to pick a framework and a theme from these options.',
  ].join(' '),
  async exec(server, { name, description }) {
    server.registerTool(name, { description }, async () => ({
      content: [
        {
          type: 'text',
          text: JSON.stringify(
            {
              frameworks: FRAMEWORKS,
              themes: themes.map(({ id, name: themeName, description: themeDescription, colors }) => ({
                id,
                name: themeName,
                description: themeDescription,
                palette: previewPalette(colors),
              })),
            },
            null,
            2,
          ),
        },
      ],
    }))
  },
}
