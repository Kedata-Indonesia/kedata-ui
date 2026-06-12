import type { ColorPalette } from '@kedataindo/slots';

const colorPaletteClassNames: Record<ColorPalette, string> = {
  primary: 'color-palette-primary',
  success: 'color-palette-success',
  danger: 'color-palette-danger',
  dark: 'color-palette-dark',
  neutral: 'color-palette-neutral',
  info: 'color-palette-info',
  warning: 'color-palette-warning',
};

export function getColorPaletteClass(colorPalette?: ColorPalette) {
  return colorPalette ? colorPaletteClassNames[colorPalette] : '';
}

export function useColorPalette(colorPalette?: ColorPalette) {
  return getColorPaletteClass(colorPalette);
}
