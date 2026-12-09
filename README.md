# Kedata UI

⚠️ Under active development ⚠️

## Packages

| Package                                                                                | Role                                                    |
| -------------------------------------------------------------------------------------- | ------------------------------------------------------- |
| `@kedataindo/react`, `@kedataindo/solid`, `@kedataindo/vue`                            | Headless components (Zag.js hooks + anatomy, no styles) |
| `@kedataindo/react-tailwind`, `@kedataindo/solid-tailwind`, `@kedataindo/vue-tailwind` | Styled components (slots + Tailwind tokens)             |
| `@kedataindo/slots`                                                                    | Framework-agnostic slot class sets                      |
| `@kedataindo/tailwind`                                                                 | Tailwind tokens and plugin                              |
| `@kedataindo/*-icons`                                                                  | Icon packages                                           |
| `@kedataindo/mcp`                                                                      | MCP server for AI coding assistants (local, private)    |

## Headless usage

```ts
import { useDialog } from '@kedataindo/react/dialog'

const api = useDialog({ open, onOpenChange })
```

See `docs/2026-12-09-headless-and-mcp.md` for the split rationale and MCP setup.
