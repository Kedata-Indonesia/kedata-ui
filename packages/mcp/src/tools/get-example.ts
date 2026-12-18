import { z } from 'zod'
import { fetchComponentList, getExample } from '../lib/fetch.js'
import { componentNameSchema } from '../lib/schema.js'
import { detectFramework } from '../lib/detect-framework.js'
import { frameworkSchema } from '../lib/schema.js'
import type { Tool } from '../lib/types.js'

export const getExampleTool: Tool<{ componentList: string[] }> = {
  name: 'get_example',
  description: 'Retrieve a specific example from Kedata UI based on the framework and component type.',
  ctx: async () => {
    const componentList = await fetchComponentList('react') // Default to 'react' for initial context
    return { componentList }
  },
  async exec(server, { ctx, name, description }) {
    server.registerTool(
      name,
      {
        description,
        inputSchema: {
          exampleId: z
            .string()
            .describe('The ID of the example of the component to retrieve. Derive it from list_examples.'),
          framework: frameworkSchema,
          component: componentNameSchema(ctx?.componentList).describe(
            'The name of the component to retrieve the example for.',
          ),
        },
      },
      async ({ framework, component, exampleId }) => {
        const example = await getExample({ framework: framework ?? detectFramework(), component, exampleId })

        return {
          content: [
            {
              type: 'text',
              text: JSON.stringify(example, null, 2),
            },
          ],
        }
      },
    )
  },
}
