import { z } from 'zod'
import { FRAMEWORKS } from './types.js'

// Falls back to a plain string when the component list could not be fetched
// (e.g. the Kedata API was unreachable at startup) so the server still starts.
// Keep the slug shape validated: the value is interpolated into the API path.
export const componentNameSchema = (componentList?: string[]) =>
  componentList?.length
    ? z.enum(componentList as [string, ...string[]])
    : z.string().regex(/^[a-z0-9-]+$/i, 'Component name must be a slug, e.g. "date-picker".')

// Auto-detected from the project package.json when omitted.
export const frameworkSchema = z
  .enum(FRAMEWORKS)
  .optional()
  .describe('Framework type. Omit to auto-detect from the project package.json.')
