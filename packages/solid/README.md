<p align="center">
  <img alt="License" src="https://img.shields.io/npm/l/@kedataindo/solid?style=for-the-badge" />
  <img alt="GitHub stars" src="https://img.shields.io/github/stars/Kedata-Indonesia/kedata-ui?logo=github&style=for-the-badge" />
  <img alt="Downloads" src="https://img.shields.io/npm/dt/@kedataindo/solid?style=for-the-badge" />
</p>

# Welcome to Kedata UI

Kedata UI is a headless, open-source UI library with over 45+ components designed for building reusable, scalable Design
Systems. It supports a wide range of JavaScript frameworks, offering dedciated packages for each supported framework.

## Supported Frameworks

Kedata UI is available for the following JavaScript frameworks:

- **React**: `@kedataindo/react`
- **Solid**: `@kedataindo/solid`
- **Vue**: `@kedataindo/vue`
- **Svelte**: `@kedataindo/svelte`

## Available Components

- [Accordion](https://github.com/Kedata-Indonesia/kedata-ui/solid/docs/components/accordion)
- [Avatar](https://github.com/Kedata-Indonesia/kedata-ui/solid/docs/components/avatar)
- [Carousel](https://github.com/Kedata-Indonesia/kedata-ui/solid/docs/components/carousel)
- [Checkbox](https://github.com/Kedata-Indonesia/kedata-ui/solid/docs/components/checkbox)
- [Clipboard](https://github.com/Kedata-Indonesia/kedata-ui/solid/docs/components/clipboard)
- [Collapsible](https://github.com/Kedata-Indonesia/kedata-ui/solid/docs/components/collapsible)
- [Color Picker](https://github.com/Kedata-Indonesia/kedata-ui/solid/docs/components/color-picker)
- [Combobox](https://github.com/Kedata-Indonesia/kedata-ui/solid/docs/components/combobox)
- [Date Picker](https://github.com/Kedata-Indonesia/kedata-ui/solid/docs/components/date-picker)
- [Dialog](https://github.com/Kedata-Indonesia/kedata-ui/solid/docs/components/dialog)
- [Editable](https://github.com/Kedata-Indonesia/kedata-ui/solid/docs/components/editable)
- [Field](https://github.com/Kedata-Indonesia/kedata-ui/solid/docs/components/field)
- [Fieldset](https://github.com/Kedata-Indonesia/kedata-ui/solid/docs/components/fieldset)
- [File Upload](https://github.com/Kedata-Indonesia/kedata-ui/solid/docs/components/file-upload)
- [Hover Card](https://github.com/Kedata-Indonesia/kedata-ui/solid/docs/components/hover-card)
- [Menu](https://github.com/Kedata-Indonesia/kedata-ui/solid/docs/components/menu)
- [Number Input](https://github.com/Kedata-Indonesia/kedata-ui/solid/docs/components/number-input)
- [Pagination](https://github.com/Kedata-Indonesia/kedata-ui/solid/docs/components/pagination)
- [Pin Input](https://github.com/Kedata-Indonesia/kedata-ui/solid/docs/components/pin-input)
- [Popover](https://github.com/Kedata-Indonesia/kedata-ui/solid/docs/components/popover)
- [Progress - Circular](https://github.com/Kedata-Indonesia/kedata-ui/solid/docs/components/progress-circular)
- [Progress - Linear](https://github.com/Kedata-Indonesia/kedata-ui/solid/docs/components/progress-linear)
- [QR Code](https://github.com/Kedata-Indonesia/kedata-ui/solid/docs/components/qr-code)
- [Radio Group](https://github.com/Kedata-Indonesia/kedata-ui/solid/docs/components/radio-group)
- [Rating Group](https://github.com/Kedata-Indonesia/kedata-ui/solid/docs/components/rating-group)
- [Segment Group](https://github.com/Kedata-Indonesia/kedata-ui/solid/docs/components/segment-group)
- [Select](https://github.com/Kedata-Indonesia/kedata-ui/solid/docs/components/select)
- [Signature Pad](https://github.com/Kedata-Indonesia/kedata-ui/solid/docs/components/signature-pad)
- [Slider](https://github.com/Kedata-Indonesia/kedata-ui/solid/docs/components/slider)
- [Splitter](https://github.com/Kedata-Indonesia/kedata-ui/solid/docs/components/splitter)
- [Switch](https://github.com/Kedata-Indonesia/kedata-ui/solid/docs/components/switch)
- [Tabs](https://github.com/Kedata-Indonesia/kedata-ui/solid/docs/components/tabs)
- [Tags Input](https://github.com/Kedata-Indonesia/kedata-ui/solid/docs/components/tags-input)
- [Toast](https://github.com/Kedata-Indonesia/kedata-ui/solid/docs/components/toast)
- [Toggle Group](https://github.com/Kedata-Indonesia/kedata-ui/solid/docs/components/toggle-group)
- [Tooltip](https://github.com/Kedata-Indonesia/kedata-ui/solid/docs/components/tooltip)
- [Tree View](https://github.com/Kedata-Indonesia/kedata-ui/solid/docs/components/tree-view)

## Installation

To install `@kedataindo/solid`, run the following command:

```bash
npm install @kedataindo/solid
```

or with yarn:

```bash
yarn add @kedataindo/solid
```

## Usage

To use a component from `@kedataindo/solid`, import it and include it in your application:

```tsx
import { Slider } from '@kedataindo/solid'
import { createSignal } from 'solid-js'

export const MySlider = () => {
  const [value, setValue] = createSignal([30])

  return (
    <Slider.Root min={-50} max={50} value={value()} onValueChange={(e) => setValue(e.value)}>
      <Slider.Label>Label</Slider.Label>
      <Slider.ValueText>{value}</Slider.ValueText>
      <Slider.Control>
        <Slider.Track>
          <Slider.Range />
        </Slider.Track>
        <Slider.Thumb index={0} />
      </Slider.Control>
    </Slider.Root>
  )
}
```

## Documentation

For more detailed documentation and examples, please visit the
[official documentation](https://github.com/Kedata-Indonesia/kedata-ui/).

## Roadmap

Feature requests are tracked in the [issue tracker](https://github.com/Kedata-Indonesia/kedata-ui/issues).

## Contribution

We welcome contributions to Kedata UI. Please read our
[contributing guidelines](https://github.com/Kedata-Indonesia/kedata-ui/blob/main/CONTRIBUTING.md) for more information
on how to contribute.

## License

This project is licensed under the terms of the
[MIT license](https://github.com/Kedata-Indonesia/kedata-ui/blob/main/LICENSE).
