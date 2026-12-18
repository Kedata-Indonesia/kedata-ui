import designSystemPrompt from '../../../../docs/design-system-prompt.md'
import type { Tool } from '../lib/types.js'

export const getDesignRulesTool: Tool = {
  name: 'get_design_rules',
  description: [
    'Get the Kedata UI design system rules: color tokens, typography, spacing, shape,',
    'animation, dark mode, and code-generation conventions. Call this before generating any Kedata UI code.',
  ].join(' '),
  async exec(server, { name, description }) {
    server.registerTool(name, { description }, async () => ({
      content: [{ type: 'text', text: designSystemPrompt }],
    }))
  },
}
