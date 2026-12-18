import { z } from 'zod'
import type { Tool } from '../lib/types.js'
import { runUnslopAudit } from '../lib/unslop.js'

/** MCP tool wrapper around the unslop-anything static UI/UX detector. */
export const auditUiTool: Tool = {
  name: 'audit_ui',
  description: [
    'Audit frontend or mobile UI files with unslop-anything static detection.',
    'Finds generic AI slop, layout anti-patterns, contrast/focus/a11y bugs,',
    'and returns severity counts with exact file/line fixes.',
  ].join(' '),
  async exec(server, { name, description }) {
    server.registerTool(
      name,
      {
        description,
        inputSchema: {
          paths: z.array(z.string().min(1)).min(1).describe('File or directory paths to scan.'),
          platform: z
            .enum(['web', 'mobile', 'universal'])
            .optional()
            .describe('Filter rules by target platform (default: all/universal).'),
          failOn: z
            .enum(['critical', 'noticeable', 'minor'])
            .optional()
            .describe('Minimum severity threshold for passed=false (default: minor).'),
          ignore: z.array(z.string().min(1)).optional().describe('Rule IDs to ignore during scan.'),
          includeTests: z.boolean().optional().describe('Include test and story files in scan.'),
          maxFindings: z
            .number()
            .int()
            .min(1)
            .max(200)
            .optional()
            .describe('Maximum findings to return in output (default: 50).'),
        },
      },
      async (input) => {
        try {
          const result = await runUnslopAudit(input)
          return {
            content: [{ type: 'text', text: JSON.stringify(result, null, 2) }],
          }
        } catch (error) {
          const message = error instanceof Error ? error.message : String(error)
          return {
            content: [{ type: 'text', text: message }],
            isError: true,
          }
        }
      },
    )
  },
}
