import type { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js'
import { API_BASE } from '../lib/fetch.js'
import type { Tool, ToolConfig } from '../lib/types.js'
import { auditUiTool } from './audit-ui.js'
import { getComponentPropsTool } from './get-component-props.js'
import { getDesignRulesTool } from './get-design-rules.js'
import { getDocsTool } from './get-docs.js'
import { getExampleTool } from './get-example.js'
import { getSetupOptionsTool } from './get-setup-options.js'
import { getThemeTool } from './get-theme.js'
import { listComponentsTool } from './list-components.js'
import { listExamplesTool } from './list-examples.js'
import { listThemesTool } from './list-themes.js'
import { searchDocsTool } from './search-docs.js'
import { stylingGuideTool } from './styling-guide.js'

const tools: Tool[] = [
  getDesignRulesTool,
  listComponentsTool,
  listExamplesTool,
  getExampleTool,
  getComponentPropsTool,
  stylingGuideTool,
  searchDocsTool,
  getDocsTool,
  listThemesTool,
  getThemeTool,
  getSetupOptionsTool,
  auditUiTool,
]

const registeredToolCache = new Map<string, Tool>()

// Startup must never wait on the Kedata API: give ctx a short budget, then
// register the tool with a degraded (plain string) input schema.
const STARTUP_CTX_BUDGET_MS = 1_500

let apiWarningShown = false

const withStartupBudget = <T>(request: Promise<T>): Promise<T | undefined> =>
  Promise.race<T | undefined>([
    request,
    new Promise<T | undefined>((resolve) => {
      setTimeout(() => resolve(undefined), STARTUP_CTX_BUDGET_MS).unref()
    }),
  ])

export const initializeTools = async (server: McpServer, config?: ToolConfig) => {
  const enabledTools = tools.filter((tool) => !tool.disabled?.(config))

  await Promise.all(
    enabledTools.map(async (tool) => {
      const toolCtx = await withStartupBudget(
        // Promise.resolve().then keeps a synchronous throw from a ctx() out of startup.
        Promise.resolve()
          .then(() => tool.ctx?.())
          .catch((error) => {
            if (!apiWarningShown) {
              apiWarningShown = true
              const reason = error instanceof Error ? error.message : String(error)
              console.error(
                `Kedata API unreachable at ${API_BASE} (${reason}); using string schemas. Override with KEDATA_MCP_API_BASE.`,
              )
            }
            return undefined
          }),
      )
      if (registeredToolCache.has(tool.name)) {
        return
      }
      registeredToolCache.set(tool.name, tool)
      tool.exec(server, {
        name: tool.name,
        description: tool.description,
        ctx: toolCtx,
        config,
      })
    }),
  )
}
