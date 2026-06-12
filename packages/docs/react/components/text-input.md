# Text Input (React)

A flexible text input component with support for icons, add-ons, and validation states.

## Basic Usage

```tsx
import { TextInput } from '@kedataindo/react';
import { KiSearchOutline } from '@kedataindo/react-icons';

<TextInput placeholder="Type something..." />
<TextInput placeholder="Search..." startIcon={KiSearchOutline} />
<TextInput placeholder="Invalid" invalid />
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `value` | `string` | - | Controlled value |
| `defaultValue` | `string` | - | Uncontrolled default value |
| `onChange` | `(value, event) => void` | - | Change handler |
| `placeholder` | `string` | - | Placeholder text |
| `disabled` | `boolean` | `false` | Disable input |
| `invalid` | `boolean` | `false` | Invalid state |
| `startIcon` | `ComponentType` | - | Leading icon |
| `endIcon` | `ComponentType` | - | Trailing icon |
| `className` | `string` | - | Additional CSS classes |
