import { fetchComponentList } from '../lib/fetch.js'
import { detectFramework } from '../lib/detect-framework.js'
import { frameworkSchema } from '../lib/schema.js'
import type { Tool } from '../lib/types.js'

export const listComponentsTool: Tool<{ componentList: string[] }> = {
  name: 'list_components',
  description:
    'List all available components in Kedata UI based on the framework type. This tool retrieves the names of all available Kedata UI components.',
  async exec(server, { name, description }) {
    server.registerTool(
      name,
      {
        description,
        inputSchema: {
          framework: frameworkSchema,
        },
      },
      async ({ framework }) => {
        const componentList = await fetchComponentList(framework ?? detectFramework())

        return {
          content: [
            {
              type: 'text',
              text: JSON.stringify(componentList, null, 2),
            },
          ],
        }
      },
    )
  },
}
