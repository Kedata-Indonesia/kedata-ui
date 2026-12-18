import { fetchComponentList, getComponentProps } from '../lib/fetch.js'
import { componentNameSchema } from '../lib/schema.js'
import { detectFramework } from '../lib/detect-framework.js'
import { frameworkSchema } from '../lib/schema.js'
import type { Tool } from '../lib/types.js'

export const getComponentPropsTool: Tool<{ componentList: string[] }> = {
  name: 'get_component_props',
  description:
    'Get the props/properties for a specific Kedata UI component in a given framework. This tool retrieves detailed information about the available props for the specified component.',
  ctx: async () => {
    const componentList = await fetchComponentList('react') // Default to 'react' for initial context
    return { componentList }
  },
  async exec(server, { name, description, ctx }) {
    server.registerTool(
      name,
      {
        description,
        inputSchema: {
          framework: frameworkSchema,
          component: componentNameSchema(ctx?.componentList).describe('The name of the component to get props for.'),
        },
      },
      async ({ framework, component }) => {
        const componentProps = await getComponentProps({ framework: framework ?? detectFramework(), component })

        return {
          content: [
            {
              type: 'text',
              text: JSON.stringify(componentProps, null, 2),
            },
          ],
        }
      },
    )
  },
}
