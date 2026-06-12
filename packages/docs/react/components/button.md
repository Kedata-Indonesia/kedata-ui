# Button (React)

A flexible button component with multiple variants, sizes, and color palettes.

## Basic Usage

```tsx
import { Button } from '@kedataindo/react';

<Button>Default</Button>
<Button variant="outline">Outline</Button>
<Button variant="text">Text</Button>
```

## Sizes

```tsx
<Button size="small">Small</Button>
<Button size="medium">Medium</Button>
<Button size="large">Large</Button>
```

## Color Palettes

```tsx
<Button colorPalette="primary">Primary</Button>
<Button colorPalette="success">Success</Button>
<Button colorPalette="danger">Danger</Button>
<Button colorPalette="warning">Warning</Button>
<Button colorPalette="info">Info</Button>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `variant` | `'solid' \| 'outline' \| 'text'` | `'solid'` | Visual style |
| `size` | `'small' \| 'medium' \| 'large'` | `'medium'` | Button size |
| `colorPalette` | `ColorPalette` | - | Color theme |
| `disabled` | `boolean` | `false` | Disable the button |
| `loading` | `boolean` | `false` | Show loading state |
| `startIcon` | `ComponentType` | - | Leading icon component |
| `endIcon` | `ComponentType` | - | Trailing icon component |
| `className` | `string` | - | Additional CSS classes |
