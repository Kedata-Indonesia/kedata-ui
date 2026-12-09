import { createRequire } from 'node:module'
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js'

// Keep serverInfo.version in sync with the published package version.
const { version } = createRequire(import.meta.url)('../package.json') as { version: string }

export const server = new McpServer({
  name: 'kedata-ui',
  version,
})
