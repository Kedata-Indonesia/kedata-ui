import themesData from '../../../../docs/themes.json' with { type: 'json' }
import { z } from 'zod'

const hexSchema = z.string().regex(/^#[0-9a-fA-F]{6}$/, 'Theme colors must be 6-digit hex')
const themeSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  description: z.string(),
  colors: z.record(z.string(), z.record(z.string(), hexSchema)),
})

export type Theme = z.infer<typeof themeSchema>

export const themes: Theme[] = z.object({ themes: z.array(themeSchema) }).parse(themesData).themes

const hexToRgb = (hex: string): string => {
  const value = hex.replace('#', '')
  const red = Number.parseInt(value.slice(0, 2), 16)
  const green = Number.parseInt(value.slice(2, 4), 16)
  const blue = Number.parseInt(value.slice(4, 6), 16)
  return `${red}, ${green}, ${blue}`
}

// Override the plugin's .color-palette-* rules under a .theme-{id} wrapper.
export const buildThemeCss = (theme: Theme): string => {
  const blocks = Object.entries(theme.colors).map(([family, shades]) => {
    const vars = Object.entries(shades)
      .map(([shade, hex]) => `  --tw-color-palette-${shade}-rgb: ${hexToRgb(hex)};`)
      .join('\n')
    return `.theme-${theme.id} .color-palette-${family} {\n${vars}\n}`
  })

  return blocks.join('\n')
}
