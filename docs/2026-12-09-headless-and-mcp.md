# Headless Packages, Tooling, and MCP (2026-12-09)

## Goal

Split Kedata UI into a headless core and a styled layer, replace ad-hoc tooling with a consistent setup, and expose the
design system to AI assistants via MCP.

## Package split

| Package                                                          | Role                                               |
| ---------------------------------------------------------------- | -------------------------------------------------- |
| `@kedataindo/react` / `solid` / `vue`                            | Headless: Zag.js `use*` hooks + anatomy, no styles |
| `@kedataindo/react-tailwind` / `solid-tailwind` / `vue-tailwind` | Styled: slots + Tailwind tokens                    |
| `@kedataindo/slots`, `@kedataindo/tailwind`                      | Unchanged                                          |
| `@kedataindo/mcp`                                                | MCP server (private)                               |

Headless version starts at `1.0.0` because the package name was previously published with styled components (breaking
change).

## Headless API

```ts
import { useDialog, dialogAnatomy } from '@kedataindo/react/dialog'

const api = useDialog({ open, onOpenChange })
api.getTriggerProps()
api.getContentProps()
```

Implemented in this milestone: `dialog`, `popover`, `checkbox` for React, Solid, and Vue. Each framework has one
behavioural test (open/close or toggle).

Anatomy is re-exported from Zag (`anatomy`), so no custom anatomy files.

## Tooling

- `biome.json`: lint only (`formatter.enabled = false`); Prettier keeps formatting.
- `lefthook.yml`: pre-commit runs Prettier then Biome on staged files.
- `scripts/check-exports.mjs`: compares runtime exports of headless components across frameworks. Run with
  `pnpm check:exports`.
- Changesets are intentionally not used; the repo already releases via `nx release`.

## MCP server

`packages/mcp` scans the local repo at runtime (no generated index):

| Tool                  | Behaviour                                                        |
| --------------------- | ---------------------------------------------------------------- |
| `list_components`     | Styled component directories per framework                       |
| `get_component_props` | Extracts `export type` blocks from component sources             |
| `get_design_rules`    | Returns `docs/design-system-prompt.md`                           |
| `get_example`         | Returns a Storybook story or docs page                           |
| `check_usage`         | Flags raw hex colors, `!important`, `React.FC`, native form tags |

Client config:

```json
{
  "mcpServers": {
    "kedata-ui": {
      "command": "node",
      "args": ["/absolute/path/to/kedata-ui/packages/mcp/dist/stdio.js"]
    }
  }
}
```

## Verification

- `pnpm --filter @kedataindo/react test` / `solid` / `vue`: 3 tests each, PASS.
- `pnpm --filter @kedataindo/{react,solid,vue} build`: PASS.
- Styled packages (`-tailwind`) build and React tests PASS.
- `pnpm check:exports`: PASS.

## Follow-ups

- Port remaining components into the headless packages, then rewire styled components to consume them per component.
- Add `list_docs` / `search_docs` MCP tools when `packages/docs` is the source of truth for guides.

## Scope expansion: full parity with `ui-readset`

Headless sources, website, templates, and scripts are now vendored from `ui-readset` (MIT, same org) instead of
hand-written per component.

- `packages/{react,solid,vue}`: full readset headless sources, zag `1.49.0`, React 19. Public factory export is `kedata`
  (`HTMLKedataProps`).
- `website/`: Next 15 + PandaCSS + Velite docs site, rebranded to `@kedataindo/*`. Builds 102 static pages.
- `templates/{next-js,nuxt,solid-start}`: copied, deps repointed to `@kedataindo/*`. Svelte-Kit template and VitePress
  `packages/docs` dropped.
- `scripts/`: readset generators converted from bun to node (node runs `.ts` natively).
- Root `Dockerfile` / `docker-compose.yml` (VitePress pipeline) removed. A new root `Dockerfile` + `docker-compose.yml`
  (website `web` + Postgres `db`) was added later for the laptop/remote deploy flow; see
  `docs/2026-12-09-docker-compose.md`.

### pnpm workspace

`pnpm-workspace.yaml` uses `nodeLinker: isolated`. The previous `hoisted` linker resolved `@zag-js/collapsible` /
`presence` / `core` to the styled packages' zag `1.3.2` while `@zag-js/react` used `1.49.0`; the mismatched
`@zag-js/store` broke change tracking, so `api.visible` stayed stale and the accordion lazy-mount tests failed. Isolated
linking fixed it.

## Verification

- `@kedataindo/react` test: 474 passed / 5 skipped (54 files).
- `@kedataindo/solid` test: 372 passed / 2 skipped (51 files).
- `@kedataindo/vue` test: 356 passed / 11 skipped (54 files).
- `@kedataindo/{react,solid,vue}` build: PASS.
- Styled packages: `tailwind`, `slots`, `react-tailwind`, `solid-tailwind`, `vue-tailwind` build PASS; `react-tailwind`
  65 tests, `solid-tailwind` 98 tests PASS.
- `@kedataindo/website` `next build`: PASS (102 static pages).
- `check:exports`, `check:anatomy`, `check:zag`, `generate:examples`, `panda codegen`,
  `biome lint packages/react/src packages/solid/src`: PASS.
- `packages/mcp`: `tsc --noEmit` + tsup build PASS. Startup needs a reachable docs API; set `KEDATA_MCP_API_BASE`
  (default `http://localhost:3000/api`).

## Known gaps

- `vue` has no lint script (matches readset).
- MCP runtime smoke requires the website API running; only build/typecheck verified here.

## Root build & script fixes

- Root `build` is now `pnpm --filter './packages/*' build`, matching readset (`bun run --filter='./packages/*' build`).
  Previously `nx run-many --target=build --all` also built the standalone templates and `website`; the solid-start
  starter has an upstream seroval conflict (`solid-js` wants `seroval ~1.6.11`, `@solidjs/start` wants `^1.8.0`, and the
  hoisted `seroval@1.6.12` shadows the `Stream` export). Templates are standalone starters, not publishable packages, so
  they are excluded from the root build. nx is still used for the manual release workflow.
- Root `check:*` / `generate:examples` / `exports:sync` now delegate to the `scripts` package
  (`pnpm --dir scripts run <script>`). Several scripts use paths relative to `scripts/` (`../packages/...`), so running
  them from the repo root silently matched nothing and passed vacuously.
- `check-publish-exports` no longer iterates the dropped `svelte` framework.
- `generate-type-docs` svelte config removed; vue hint uses a pnpm command.

## Dead code dibersihkan (2026-12-09)

Sisa `svelte` dan file yatim tanpa pemanggil dihapus. Bukti: pencarian impor (statis + dinamis) tidak menemukan pemakai,
lalu `next build` + `tsc --noEmit` tetap PASS.

| Dihapus                                                               | Alasan                                                                                                                               |
| --------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| `website/src/content/types/svelte/` (64 file)                         | `@kedataindo/svelte` tidak ada di workspace/npm (404); `frameworks` = react/vue/solid. Data ini hanya muncul di `/api/types/svelte`. |
| `FRAMEWORKS` di `packages/mcp/src/lib/types.ts` → tanpa `'svelte'`    | Enum tool MCP menawarkan framework yang tidak punya paket.                                                                           |
| `website/src/components/{context-table,iframe-example,pre}.tsx`       | Tak diimpor/di-map di mana pun (`mdx-content.tsx` punya `Pre` sendiri).                                                              |
| `website/src/components/auth/{sign-in-button,sign-in-link}.tsx`       | Digantikan `email-signin-form.tsx` / `oauth-signin-buttons.tsx` / `user-button.tsx`.                                                 |
| `website/src/components/ui/prose.tsx`                                 | `Prose` tidak dipakai; styling prose ada di `mdx-content.tsx`.                                                                       |
| `website/src/lib/license-key.ts`                                      | `generateLicenseKey` tanpa pemanggil.                                                                                                |
| `scripts/src/{exports-check-local,generate-prompt,generate-types}.ts` | Tidak ada di `scripts/package.json` dan tidak dirujuk docs.                                                                          |
| `'@zag-js/svelte-unused'` di `check-zag-versions.ts`                  | Placeholder fiktif di daftar ignore.                                                                                                 |

Hasil setelah pembersihan: `next build` 100/100 halaman (sebelumnya 102), `/api/types/svelte` → `[]`, `check:zag` 67
paket @ `1.49.0`, `tsc` website dan `scripts` exit 0, MCP rebuild + `tools/list` OK.
