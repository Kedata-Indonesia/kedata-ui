# Getting Started with React

Kedata UI now provides a React component library built with the same design tokens and slot system as Vue and SolidJS.

## Installation

```bash
pnpm add @kedataindo/react @kedataindo/react-icons
```

## Import Styles

Import the stylesheet in your app entry:

```tsx
import '@kedataindo/react/style';
```

## Usage Example

```tsx
import { Button } from '@kedataindo/react';

function App() {
  return (
    <Button colorPalette="primary" size="medium">
      Get Started
    </Button>
  );
}
```

## Architecture

Each component is composed of:

- **`Component.tsx`** — the React component.
- **`useComponent.ts`** — a hook returning prop getters.
- **`index.types.ts`** — TypeScript prop types.

Visual styles come from `@kedataindo/slots` via `tailwind-variants`.
