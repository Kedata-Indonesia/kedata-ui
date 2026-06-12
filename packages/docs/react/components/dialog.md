# Dialog (React)

A modal dialog component with header, body, and footer slots.

## Basic Usage

```tsx
import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogBody,
  DialogFooter,
  Button,
} from '@kedataindo/react';

function App() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button onClick={() => setOpen(true)}>Open Dialog</Button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader showCloseButton onClose={() => setOpen(false)}>
            Dialog Title
          </DialogHeader>
          <DialogBody>Dialog body content goes here.</DialogBody>
          <DialogFooter>
            <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
            <Button onClick={() => setOpen(false)}>Confirm</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
```

## Props

### Dialog

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `open` | `boolean` | - | Controlled open state |
| `onOpenChange` | `(open) => void` | - | Open state change handler |

### DialogContent

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `position` | `'center' \| 'top-center' \| 'bottom-center'` | `'center'` | Dialog position |
| `paddingless` | `boolean` | `false` | Remove padding |

### DialogHeader

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `showCloseButton` | `boolean` | `false` | Show close button |
| `onClose` | `() => void` | - | Close button handler |
