import { z } from 'zod'

// Falls back to a plain string when the component list could not be fetched
// (e.g. the Kedata API was unreachable at startup) so the server still starts.
export const componentNameSchema = (componentList?: string[]) =>
  componentList?.length ? z.enum(componentList as [string, ...string[]]) : z.string()
