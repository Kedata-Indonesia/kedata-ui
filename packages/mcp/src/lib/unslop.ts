import { execFile } from 'node:child_process'
import { existsSync } from 'node:fs'
import { homedir } from 'node:os'
import { join, resolve } from 'node:path'

export type UnslopPlatform = 'web' | 'mobile' | 'universal'
export type UnslopSeverity = 'critical' | 'noticeable' | 'minor'

export interface UnslopFinding {
  rule: string
  family: string
  severity: UnslopSeverity
  file: string
  line: number
  snippet: string
  message: string
  fix: string
}

export interface UnslopReport {
  version: number
  filesScanned: number
  unreadable: string[]
  skipped: string[]
  findings: UnslopFinding[]
}

export interface AuditUiOptions {
  paths: string[]
  platform?: UnslopPlatform
  failOn?: UnslopSeverity
  ignore?: string[]
  includeTests?: boolean
  maxFindings?: number
}

export interface AuditUiResult {
  detectorSource: string
  passed: boolean
  exitCode: number
  filesScanned: number
  totalFindings: number
  truncated: boolean
  countsBySeverity: Record<UnslopSeverity, number>
  unreadable: string[]
  skipped: string[]
  findings: UnslopFinding[]
}

export interface DetectorCommand {
  command: string
  prefixArgs: string[]
  source: string
}

const DEFAULT_MAX_FINDINGS = 50
const DETECT_TIMEOUT_MS = 20_000
const DETECT_MAX_BUFFER = 10 * 1024 * 1024

/** Locate the unslop-anything detect script or npx fallback without mutating dependencies. */
export function resolveDetectorCommand(
  env: NodeJS.ProcessEnv = process.env,
  home: string = homedir(),
  exists: (path: string) => boolean = existsSync,
): DetectorCommand {
  const customPath = env.UNSLOP_DETECT_PATH?.trim()
  if (customPath) {
    if (!exists(customPath)) {
      throw new Error(`UNSLOP_DETECT_PATH does not exist: ${customPath}`)
    }
    return { command: process.execPath, prefixArgs: [customPath], source: customPath }
  }

  const candidates = [
    join(home, '.agents', 'skills', 'unslop-anything', 'scripts', 'detect.js'),
    join(home, '.claude', 'skills', 'unslop-anything', 'scripts', 'detect.js'),
  ]

  for (const candidate of candidates) {
    if (exists(candidate)) {
      return { command: process.execPath, prefixArgs: [candidate], source: candidate }
    }
  }

  return {
    command: 'npx',
    prefixArgs: ['--no-install', 'unslop-anything', 'detect'],
    source: 'npx:unslop-anything',
  }
}

/** Validate and normalize target paths before executing the detector CLI. */
export function validateScanPaths(
  paths: string[],
  cwd: string = process.cwd(),
  exists: (path: string) => boolean = existsSync,
): string[] {
  const cleaned = paths.map((item) => item.trim()).filter(Boolean)
  if (cleaned.length === 0) {
    throw new Error('At least one non-empty path is required.')
  }

  return cleaned.map((item) => {
    const resolved = resolve(cwd, item)
    if (!exists(resolved)) {
      throw new Error(`Scan target does not exist: ${item}`)
    }
    return resolved
  })
}

/** Build CLI flags for unslop-anything detect.js. */
export function buildDetectArgs(options: AuditUiOptions, resolvedPaths: string[]): string[] {
  const args = ['--json']
  if (options.platform) args.push('--platform', options.platform)
  if (options.failOn) args.push('--fail-on', options.failOn)
  const ignoreRules = options.ignore?.map((item) => item.trim()).filter(Boolean)
  if (ignoreRules && ignoreRules.length > 0) {
    args.push('--ignore', ignoreRules.join(','))
  }
  if (options.includeTests) args.push('--include-tests')
  args.push(...resolvedPaths)
  return args
}

/** Parse and summarize JSON output produced by detect.js (exit code 0, 1, or 2). */
export function parseDetectOutput(
  rawJson: string,
  exitCode: number,
  detectorSource: string,
  maxFindings: number = DEFAULT_MAX_FINDINGS,
): AuditUiResult {
  if (exitCode !== 0 && exitCode !== 1 && exitCode !== 2) {
    throw new Error(`Unexpected detector exit code: ${exitCode}`)
  }

  let report: UnslopReport
  try {
    report = JSON.parse(rawJson) as UnslopReport
  } catch (error) {
    const msg = error instanceof Error ? error.message : String(error)
    throw new Error(`Invalid detector JSON output: ${msg}`)
  }

  const findings = Array.isArray(report.findings) ? report.findings : []
  const countsBySeverity: Record<UnslopSeverity, number> = {
    critical: 0,
    noticeable: 0,
    minor: 0,
  }

  for (const item of findings) {
    if (item.severity in countsBySeverity) {
      countsBySeverity[item.severity] += 1
    }
  }

  const limit = Math.max(1, maxFindings)
  const truncated = findings.length > limit

  return {
    detectorSource,
    passed: exitCode === 0,
    exitCode,
    filesScanned: report.filesScanned ?? 0,
    totalFindings: findings.length,
    truncated,
    countsBySeverity,
    unreadable: Array.isArray(report.unreadable) ? report.unreadable : [],
    skipped: Array.isArray(report.skipped) ? report.skipped : [],
    findings: truncated ? findings.slice(0, limit) : findings,
  }
}

/** Execute unslop-anything detect against target paths and return structured audit data. */
export async function runUnslopAudit(options: AuditUiOptions): Promise<AuditUiResult> {
  const detector = resolveDetectorCommand()
  const resolvedPaths = validateScanPaths(options.paths)
  const args = [...detector.prefixArgs, ...buildDetectArgs(options, resolvedPaths)]

  return new Promise((resolvePromise, reject) => {
    execFile(
      detector.command,
      args,
      { timeout: DETECT_TIMEOUT_MS, maxBuffer: DETECT_MAX_BUFFER },
      (error, stdout, stderr) => {
        const rawCode: unknown = error ? (error as { code?: unknown }).code : 0
        const exitCode = typeof rawCode === 'number' ? rawCode : 1

        // detect.js still prints a JSON report when it exits 1 (unreadable
        // or zero scanned files); keep that report instead of failing.
        if ((exitCode === 0 || exitCode === 1 || exitCode === 2) && stdout.trim()) {
          try {
            const parsed = parseDetectOutput(stdout, exitCode, detector.source, options.maxFindings)
            resolvePromise(parsed)
            return
          } catch (parseError) {
            if (exitCode !== 1) {
              reject(parseError)
              return
            }
          }
        }

        const detail = stderr.trim() || error?.message || 'Unknown error'
        const hint = detector.source.startsWith('npx:')
          ? ' Install the unslop-anything skill or set UNSLOP_DETECT_PATH.'
          : ''
        reject(new Error(`unslop-anything detect failed: ${detail}.${hint}`))
      },
    )
  })
}
