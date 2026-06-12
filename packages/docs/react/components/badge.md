# Badge (React)

A small status indicator component.

## Basic Usage

```tsx
import { Badge } from '@kedataindo/react';

<Badge>Default</Badge>
<Badge colorPalette="primary">Primary</Badge>
<Badge colorPalette="danger">Danger</Badge>
<Badge colorPalette="success">Success</Badge>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `variant` | `'subtle'` | `'subtle'` | Badge style |
| `colorPalette` | `ColorPalette` | - | Color theme |
| `className` | `string` | - | Additional CSS classes |
