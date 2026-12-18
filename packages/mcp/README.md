# Kedata UI MCP Server

An MCP server providing AI assistants with access to Kedata UI components, examples, documentation, and styling guides
across React, Vue, and Solid.js frameworks.

## Features

- **Component Discovery**: List all available components for any framework
- **Example Retrieval**: Get complete, runnable code examples
- **Documentation Search**: Search docs and fetch full page content
- **Styling Guides**: Access CSS variables and data attributes for customization
- **Multi-Framework**: Support for React, Vue, and Solid.js

## Available Tools

- `get_setup_options` - Frameworks + theme presets to offer the user in a setup prompt
- `list_themes` / `get_theme` - List and fetch theme presets (palette combinations + ready CSS)
- `get_design_rules` - Get the mandatory Kedata UI design system rules (tokens, typography, spacing, animation, dark
  mode)
- `list_components` - List all Kedata UI components for a framework
- `list_examples` - Get available examples for a component
- `get_example` - Retrieve complete example code with dependencies
- `get_component_props` - Get component props for a framework
- `styling_guide` - Get CSS variables and data attributes for styling
- `search_docs` - Search documentation pages by keyword
- `get_docs` - Get full markdown documentation for a page slug
- `audit_ui` - Audit UI files for generic AI slop, layout anti-patterns, and contrast/focus/a11y issues via
  unslop-anything (needs the skill installed or `UNSLOP_DETECT_PATH` set)

## Setup

### Claude Desktop / Cursor

```json
{
  "mcpServers": {
    "kedata-ui": {
      "command": "npx",
      "args": ["-y", "@kedataindo/mcp"]
    }
  }
}
```

## License

MIT @ Kedata UI contributors

## Configuration

The server reads data from the hosted docs API at `https://dev-ui.kedata.cloud/api` by default. Override with:

```bash
KEDATA_MCP_API_BASE=https://<docs-host>/api node dist/stdio.js
```

If the API is unreachable the server still starts: component tools fall back to plain string schemas and only the data
calls fail.
