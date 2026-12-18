// Smoke test: MCP stdio server must answer initialize/tools even when the
// Kedata API is unreachable, and must fail tool calls instead of crashing.
// Run: node test/stdio.smoke.mjs
import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

const detectorDir = mkdtempSync(join(tmpdir(), 'kedata-mcp-smoke-'))
const fakeDetector = join(detectorDir, 'detect.js')
writeFileSync(
  fakeDetector,
  'process.stdout.write(JSON.stringify({version:1,filesScanned:1,unreadable:[],skipped:[],findings:[]}))',
)

const INIT = {
  jsonrpc: '2.0',
  id: 1,
  method: 'initialize',
  params: {
    protocolVersion: '2024-11-05',
    capabilities: {},
    clientInfo: { name: 'smoke', version: '1' },
  },
}

const run = (apiBase, calls) =>
  new Promise((resolve) => {
    const child = spawn(process.execPath, ['dist/stdio.js'], {
      env: {
        ...process.env,
        KEDATA_MCP_API_BASE: apiBase,
        UNSLOP_DETECT_PATH: fakeDetector,
      },
      stdio: ['pipe', 'pipe', 'pipe'],
    })
    const startedAt = Date.now()

    let buffer = ''
    let err = ''
    const replies = []
    const at = {}
    const expectedIds = new Set([INIT.id, ...calls.filter((c) => c.id).map((c) => c.id)])

    child.stderr.on('data', (d) => (err += d))

    child.stdout.on('data', (chunk) => {
      buffer += chunk
      const lines = buffer.split('\n')
      buffer = lines.pop() ?? ''

      for (const line of lines.filter(Boolean)) {
        const reply = JSON.parse(line)
        replies.push(reply)
        at[reply.id] = Date.now() - startedAt
      }

      if (expectedIds.size && [...expectedIds].every((id) => id in at)) {
        expectedIds.clear()
        child.stdin.end()
      }
    })

    const messages = [INIT, { jsonrpc: '2.0', method: 'notifications/initialized' }, ...calls]
    for (const m of messages) child.stdin.write(`${JSON.stringify(m)}\n`)

    const kill = setTimeout(() => child.kill('SIGKILL'), 30_000)
    child.on('exit', (code) => {
      clearTimeout(kill)
      resolve({ code, err, replies, at })
    })
  })

const byId = (replies, id) => replies.find((r) => r.id === id)

// 1. API unreachable (connection refused): server still starts and answers.
{
  const { code, err, replies } = await run('http://127.0.0.1:9999/api', [
    { jsonrpc: '2.0', id: 2, method: 'tools/list', params: {} },
    {
      jsonrpc: '2.0',
      id: 3,
      method: 'tools/call',
      params: { name: 'list_components', arguments: { framework: 'react' } },
    },
    { jsonrpc: '2.0', id: 4, method: 'tools/call', params: { name: 'get_setup_options', arguments: {} } },
    { jsonrpc: '2.0', id: 5, method: 'tools/call', params: { name: 'get_design_rules', arguments: {} } },
    {
      jsonrpc: '2.0',
      id: 6,
      method: 'tools/call',
      params: { name: 'get_theme', arguments: { id: 'violet' } },
    },
    {
      jsonrpc: '2.0',
      id: 7,
      method: 'tools/call',
      params: { name: 'audit_ui', arguments: { paths: ['src/tools/get-design-rules.ts'] } },
    },
    {
      jsonrpc: '2.0',
      id: 8,
      method: 'tools/call',
      params: { name: 'audit_ui', arguments: { paths: ['./does-not-exist-audit-target'] } },
    },
  ])

  assert.equal(byId(replies, 1)?.result?.serverInfo?.name, 'kedata-ui', 'initialize harus sukses')
  assert.equal(byId(replies, 2)?.result?.tools?.length, 12, 'semua 12 tool harus terdaftar')
  assert.ok(
    byId(replies, 2)?.result?.tools?.some((t) => t.name === 'audit_ui'),
    'audit_ui harus terdaftar',
  )
  assert.equal(byId(replies, 3)?.result?.isError, true, 'tool call harus balik isError, bukan crash')
  const setup = byId(replies, 4)?.result?.content?.[0]?.text ?? ''
  assert.match(setup, /"frameworks"/, 'get_setup_options harus jalan tanpa API')
  assert.match(byId(replies, 5)?.result?.content?.[0]?.text ?? '', /Color Tokens are Law/, 'get_design_rules embedded')
  const theme = byId(replies, 6)?.result?.content?.[1]?.text ?? ''
  assert.match(theme, /--tw-color-palette-500-rgb: 139, 92, 246;/, 'get_theme harus generate CSS RGB')
  const auditOk = byId(replies, 7)?.result
  assert.notEqual(auditOk?.isError, true, 'audit_ui pada file valid harus sukses offline')
  const auditJson = JSON.parse(auditOk?.content?.[0]?.text ?? '{}')
  assert.equal(auditJson.filesScanned, 1, 'audit_ui harus memindai 1 file')
  assert.equal(typeof auditJson.passed, 'boolean', 'audit_ui harus mengembalikan status passed')
  assert.equal(byId(replies, 8)?.result?.isError, true, 'audit_ui pada path kosong harus balik isError')
  assert.equal(code, 0, `proses harus keluar normal, dapat ${code}: ${err}`)
  assert.match(err, /Kedata API unreachable at .*127\.0\.0\.1:9999/, 'ctx gagal harus dilaporkan di stderr')
  console.log('ok: API mati -> initialize + tools/list jalan, tool call isError')
}

// 2. API blackhole (tidak menolak koneksi): tidak boleh menggantung selamanya.
{
  const { code, replies, at } = await run('http://10.255.255.1/api', [
    {
      jsonrpc: '2.0',
      id: 2,
      method: 'tools/call',
      params: { name: 'list_components', arguments: { framework: 'react' } },
    },
  ])
  assert.equal(byId(replies, 1)?.result?.serverInfo?.name, 'kedata-ui')
  assert.equal(byId(replies, 2)?.result?.isError, true, 'harus timeout jadi isError')
  // Init must not wait for the 5s fetch timeout, and must come before the tool call.
  assert.ok(at[1] < at[2], `initialize harus lebih dulu dari tools/call (${at[1]} vs ${at[2]}ms)`)
  assert.ok(at[1] < 4_000, `initialize tidak boleh menunggu timeout fetch, tapi ${at[1]}ms`)
  assert.ok(at[2] < 10_000, `tools/call harus gagal <=5s (plus startup), tapi ${at[2]}ms`)
  assert.equal(code, 0)
  console.log(`ok: host blackhole -> initialize ${at[1]}ms, tool error ${at[2]}ms, bukan hang`)
}

rmSync(detectorDir, { recursive: true, force: true })
