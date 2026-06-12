# Kedata UI React Support Plan

## 1. Overview

Tujuan dari rencana ini adalah menambahkan dukungan React sebagai framework utama di Kedata UI, setara dengan Vue 3 dan SolidJS yang sudah ada.

## 2. Status Saat Ini

| Framework | Status |
|---|---|
| Vue 3 | Ready (`packages/vue`) |
| SolidJS | Ready (`packages/solid`) |
| React | Implemented (`packages/react`) |

## 3. Deliverables

- Package baru: `packages/react`
- Komponen React untuk semua komponen yang ada di Vue/Solid
- Testing dengan Vitest + @testing-library/react
- Storybook React
- Dokumentasi VitePress di menu React terpisah
- Design system prompt diperbarui

## 4. Package Structure

```
packages/react/
├── src/
│   ├── styles/
│   │   └── index.css
│   ├── button/
│   │   ├── Button.tsx
│   │   ├── useButton.ts
│   │   ├── index.types.ts
│   │   ├── __test__/
│   │   │   └── Button.test.tsx
│   │   ├── __stories__/
│   │   │   └── Button.stories.tsx
│   │   └── index.ts
│   ├── icon-button/
│   ├── badge/
│   ├── tag/
│   ├── label/
│   ├── helper-text/
│   ├── error-message/
│   ├── error-list/
│   ├── form-field/
│   ├── text-input/
│   ├── textarea-input/
│   ├── password-input/
│   ├── pin-input/
│   ├── select-input/
│   ├── select-picker/
│   ├── checkbox/
│   ├── checkbox-group/
│   ├── radio/
│   ├── radio-group/
│   ├── switch/
│   ├── avatar/
│   ├── dialog/
│   ├── menu/
│   ├── popover/
│   ├── tooltip/
│   ├── data-table/
│   ├── pagination/
│   ├── feedback/
│   ├── chat-bubble/
│   ├── color-input/
│   ├── color-picker/
│   ├── swal-alert/
│   ├── swal-confirmation/
│   ├── swal-toast/
│   ├── tw-merge.ts
│   ├── use-color-palette.ts
│   ├── index.ts
│   └── types.ts
├── .storybook/
│   ├── main.ts
│   ├── preview.ts
│   └── preview-head.html
├── package.json
├── project.json
├── tsconfig.json
├── tsconfig.build.json
├── tsconfig.lib.json
├── vite.config.ts
├── tailwind.config.ts
├── vitest.config.ts
├── postcss.config.js
└── README.md
```

## 5. Configuration Files

### 5.1 package.json
- Nama package: `@kedataindo/react`
- Build tool: Vite
- Test tool: Vitest
- Storybook: @storybook/react-vite

### 5.2 vite.config.ts
- Entry: `src/index.ts`
- External: react, react-dom, @zag-js/*, @kedata-ui/*, @kedataindo/*, clsx, tailwind-merge, sweetalert2

### 5.3 tailwind.config.ts
- Gunakan `@kedataindo/tailwind` colors dan fontSize.
- Content mencakup `src` dan `../slots/src`.

### 5.4 tsconfig.json
- Strict mode, jsx: react-jsx, target es2020, moduleResolution bundler.

### 5.5 project.json
- Target build dan test untuk Nx.

## 6. Component Implementation Plan

### Phase 1 — Foundation
- Button
- IconButton
- Badge
- Tag
- Label
- HelperText
- ErrorMessage
- ErrorList
- FormField

### Phase 2 — Form
- TextInput
- TextareaInput
- PasswordInput
- PinInput
- SelectInput
- SelectPicker
- Checkbox
- CheckboxGroup
- Radio
- RadioGroup
- Switch

### Phase 3 — Overlay & Display
- Avatar
- Dialog
- Menu
- Popover
- Tooltip
- DataTable
- Pagination
- Feedback
- ChatBubble

### Phase 4 — Advanced
- ColorInput
- ColorPicker
- SwalAlert
- SwalConfirmation
- SwalToast

## 7. Architecture Pattern

Setiap komponen mengikuti pola:

```tsx
// Komponen
export function Button(props: ButtonProps) {
  const api = useButton(props);
  return <button {...api.getRootProps()}>{props.children}</button>;
}

// Hook
export function useButton(props: ButtonProps) {
  const slots = useMemo(() => buttonSlots({ ... }), [...]);
  return { getRootProps, getStartIconProps, getEndIconProps };
}

// Types
export type ButtonProps = { ... };
```

## 8. Testing Strategy

- @testing-library/react
- jsdom environment
- Test: render, classes, states, events

## 9. Storybook

- @storybook/react-vite
- Port: 6007
- Stories untuk setiap komponen

## 10. Documentation

- Update `packages/docs/.vitepress/config.ts`
- Tambahkan menu "React Components"
- Buat file dokumentasi per komponen di `packages/docs/react/components/`

## 11. Update Design System Prompt

- React sebagai framework utama
- Tambahkan contoh kode React
- Update Quick Reference dan Do's/Don'ts

## 12. Execution Order

1. Setup package dan config files
2. Implement utilities (tw, useColorPalette)
3. Phase 1 — Foundation
4. Phase 2 — Form
5. Phase 3 — Overlay & Display
6. Phase 4 — Advanced
7. Storybook setup
8. Documentation setup
9. Update design system prompt
10. Root build verification
