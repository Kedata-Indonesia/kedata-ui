## 0.4.4 (2026-12-18)

### 🚀 Features

- **blog:** load blog content from CMS delivery API ([462a3ed5](https://github.com/Kedata-Indonesia/kedata-ui/commit/462a3ed5))
- **date-picker:** open calendar on input field click ([61e5309e](https://github.com/Kedata-Indonesia/kedata-ui/commit/61e5309e))
- **mcp:** enforce design system rules and theme setup ([e5548e9d](https://github.com/Kedata-Indonesia/kedata-ui/commit/e5548e9d))
- **sidebar-menu:** add SidebarMenu component and audit_ui MCP tool ([50e17f5d](https://github.com/Kedata-Indonesia/kedata-ui/commit/50e17f5d))
- **studio:** add custom form visual builder ([7f71f85b](https://github.com/Kedata-Indonesia/kedata-ui/commit/7f71f85b))

### 🩹 Fixes

- **blog:** replace and remove media with Ark UI references ([c43d59cb](https://github.com/Kedata-Indonesia/kedata-ui/commit/c43d59cb))

### ❤️ Thank You

- harasya @harasya

## 0.4.3 (2026-12-15)

### 🚀 Features

- **custom-form:** add @kedataindo/custom-form package and docs ([c47c8654](https://github.com/Kedata-Indonesia/kedata-ui/commit/c47c8654))
- **mcp:** make @kedataindo/mcp publishable to npm ([3ca430c2](https://github.com/Kedata-Indonesia/kedata-ui/commit/3ca430c2))
- **react:** add React component library with docs, icons, and Docker integration ([c302c1a8](https://github.com/Kedata-Indonesia/kedata-ui/commit/c302c1a8))

### 🩹 Fixes

- **mcp:** never block startup on Kedata API availability ([9e63da7a](https://github.com/Kedata-Indonesia/kedata-ui/commit/9e63da7a))
- **mcp:** harden review findings for startup fix ([004e332e](https://github.com/Kedata-Indonesia/kedata-ui/commit/004e332e))
- **mcp:** report real package version in serverInfo ([398b6342](https://github.com/Kedata-Indonesia/kedata-ui/commit/398b6342))
- **mcp:** default to hosted docs API and collapse startup warning ([daed7924](https://github.com/Kedata-Indonesia/kedata-ui/commit/daed7924))
- **mcp:** widen startup ctx budget for remote default host ([82a8793a](https://github.com/Kedata-Indonesia/kedata-ui/commit/82a8793a))
- **solid:** bump to 0.4.4 and align @kedataindo/slots to 0.4.5 ([380f48a2](https://github.com/Kedata-Indonesia/kedata-ui/commit/380f48a2))
- **vue-tailwind:** declare toolkit-js and clsx deps after root cleanup ([76d2006a](https://github.com/Kedata-Indonesia/kedata-ui/commit/76d2006a))

### ❤️ Thank You

- harasya @harasya

## 0.4.2 (2026-04-17)

### 🚀 Features

- update props ([456abbb](https://github.com/Kedata-Indonesia/kedata-ui/commit/456abbb))
- add docs package (VitePress) ([a12860a](https://github.com/Kedata-Indonesia/kedata-ui/commit/a12860a))
- **deploy:** rename Dockerfile and add docker-compose ([653bb92](https://github.com/Kedata-Indonesia/kedata-ui/commit/653bb92))
- **docs:** add Dockerfile and .dockerignore for containerized docs deployment ([3e22de8](https://github.com/Kedata-Indonesia/kedata-ui/commit/3e22de8))
- **docs:** add Foundation and Assets sections to documentation ([b4c5085](https://github.com/Kedata-Indonesia/kedata-ui/commit/b4c5085))
- **vue:** add tooltip placement, new component exports, and build CSS ([77d47ed](https://github.com/Kedata-Indonesia/kedata-ui/commit/77d47ed))

### 🩹 Fixes

- **pagination:** inactive items border-only style, fix VitePress border reset ([dbb91e6](https://github.com/Kedata-Indonesia/kedata-ui/commit/dbb91e6))
- **select-picker:** add dark mode styles for dropdown options ([cb0876f](https://github.com/Kedata-Indonesia/kedata-ui/commit/cb0876f))
- **slots:** add dark mode support and fix positioner z-index ([0b266a7](https://github.com/Kedata-Indonesia/kedata-ui/commit/0b266a7))
- **solid:** use pnpm instead of yarn for test command in build script ([e0a8fea](https://github.com/Kedata-Indonesia/kedata-ui/commit/e0a8fea))
- **vue:** move vue to peerDependencies to prevent dual instance on SSR ([4d4efcc](https://github.com/Kedata-Indonesia/kedata-ui/commit/4d4efcc))
- **vue:** add node export condition and fix external regex for SSR compatibility ([dd48ebd](https://github.com/Kedata-Indonesia/kedata-ui/commit/dd48ebd))
- **vue:** revert node export condition, bump versions ([c3098bc](https://github.com/Kedata-Indonesia/kedata-ui/commit/c3098bc))
- **vue:** overlay components — dialog, menu, popover, tooltip ([c509584](https://github.com/Kedata-Indonesia/kedata-ui/commit/c509584))

### ❤️ Thank You

- canggih
- harasya @harasya

## 0.3.2 (2025-10-19)

### 🩹 Fixes

- **dependencies:** update @kedata-ui packages to version 0.3.1 ([f2b7b2a](https://github.com/kedata-software/kedata-ui/commit/f2b7b2a))
- **vue/icon-button:** standardize import quotes and enable inheritAttrs ([2aa0c0d](https://github.com/kedata-software/kedata-ui/commit/2aa0c0d))
- **vue/popover:** standardize import quotes and update type assertion for getTriggerProps ([c5557d0](https://github.com/kedata-software/kedata-ui/commit/c5557d0))

### ❤️ Thank You

- Alfian Andi Nugraha @alfianandinugraha

## 0.3.1 (2025-10-18)

### 🚀 Features

- **dependencies:** update @zag-js/pin-input to version 1.3.2 and bump related package specifiers to 0.3.0 ([7ed475b](https://github.com/kedata-software/kedata-ui/commit/7ed475b))

### ❤️ Thank You

- Alfian Andi Nugraha @alfianandinugraha

## 0.3.0 (2025-10-12)

### 🚀 Features

- **vue:** add PinInput component and related types, hooks, and stories ([e20abaa](https://github.com/kedata-software/kedata-ui/commit/e20abaa))

### 🩹 Fixes

- **pnpm-lock.yaml:** update package specifiers to version 0.2.3 and bump vue-component-type-helpers to 3.1.1 ([4608075](https://github.com/kedata-software/kedata-ui/commit/4608075))

### ❤️ Thank You

- Alfian Andi Nugraha @alfianandinugraha

## 0.2.3 (2025-08-27)

### 🚀 Features

- **vue:** add support @select on Menu ([259ba2b](https://github.com/kedata-software/kedata-ui/commit/259ba2b))

### 🩹 Fixes

- **pnpm-lock.yaml:** fix lock file ([c37db3f](https://github.com/kedata-software/kedata-ui/commit/c37db3f))

### ❤️ Thank You

- Alfian Andi Nugraha @alfianandinugraha

## 0.2.2 (2025-08-25)

### 🩹 Fixes

- update lockfile ([e281064](https://github.com/kedata-software/kedata-ui/commit/e281064))
- **vue:** fix props getter types ([6d8afcd](https://github.com/kedata-software/kedata-ui/commit/6d8afcd))

### ❤️ Thank You

- Alfian Andi Nugraha @alfianandinugraha

## 0.2.1 (2025-08-06)

### 🚀 Features

- **button:** update ButtonProps type with default value for 'type' and refactor imports for consistency ([a6f40c7](https://github.com/kedata-software/kedata-ui/commit/a6f40c7))
- **chat-bubble:** standardize import quotes and set default variant for props in ChatBubble component ([63e95cd](https://github.com/kedata-software/kedata-ui/commit/63e95cd))
- **label:** add default value for showAsterisk prop and update its type definition for clarity ([9a734b4](https://github.com/kedata-software/kedata-ui/commit/9a734b4))
- **radio:** standardize import quotes and add conditional rendering for description slot ([1a343fa](https://github.com/kedata-software/kedata-ui/commit/1a343fa))
- **select-input:** set default mode for SelectInput props and add conditional logic for value setter ([0d00701](https://github.com/kedata-software/kedata-ui/commit/0d00701))
- **select-picker:** standardize import quotes and improve consistency in useSelectPicker component ([6d874a6](https://github.com/kedata-software/kedata-ui/commit/6d874a6))
- **swal-alert:** add 'icon' part to swalAlertParts for improved customization options ([04f284c](https://github.com/kedata-software/kedata-ui/commit/04f284c))
- **swal-alert:** enhance swalAlertSlots with centralized text alignment and icon styling for better UI consistency ([078d7f4](https://github.com/kedata-software/kedata-ui/commit/078d7f4))
- **swal-alert:** refactor SwalAlert.vue for consistency in imports and enhance icon slot binding with color palette prop ([a02e879](https://github.com/kedata-software/kedata-ui/commit/a02e879))

### ❤️ Thank You

- Alfian Andi Nugraha @alfianandinugraha

## 0.2.0 (2025-08-03)

### 🚀 Features

- migrate to pnpm ([0b25b86](https://github.com/kedata-software/kedata-ui/commit/0b25b86))
- add pnpm setup to manual release workflow and enable caching for faster installs ([a7ce71b](https://github.com/kedata-software/kedata-ui/commit/a7ce71b))
- enable pnpm caching in manual release workflow for improved performance during setup ([69998f2](https://github.com/kedata-software/kedata-ui/commit/69998f2))
- streamline manual release workflow by updating pnpm setup and removing redundant configurations for efficiency ([b447d6b](https://github.com/kedata-software/kedata-ui/commit/b447d6b))
- **npm:** add skipLockFileUpdate option for version generator in nx.json ([2aa2997](https://github.com/kedata-software/kedata-ui/commit/2aa2997))
- **vue:** add useDialogContext for enhanced dialog management and inject functionality in the dialog module ([68fad83](https://github.com/kedata-software/kedata-ui/commit/68fad83))

### 🩹 Fixes

- update package versions and remove deprecated postcss-prettify dependency ([de3f596](https://github.com/kedata-software/kedata-ui/commit/de3f596))
- **deps:** fix lock file ([0716715](https://github.com/kedata-software/kedata-ui/commit/0716715))
- **vue:** unify quotation style in dialog exports for consistency across the module ([35be242](https://github.com/kedata-software/kedata-ui/commit/35be242))
- **vue:** unify quotation style in withDialog component for consistency across the dialog module ([83655c1](https://github.com/kedata-software/kedata-ui/commit/83655c1))

### ❤️ Thank You

- Alfian Andi Nugraha @alfianandinugraha

## 0.1.9 (2025-08-02)

This was a version bump only, there were no code changes.

## 0.1.8 (2025-08-02)

### 🚀 Features

- **vue:** add mapValueSelect support for value selection in menu component ([7a547d7](https://github.com/kedata-software/kedata-ui/commit/7a547d7))

### ❤️ Thank You

- Alfian Andi Nugraha @alfianandinugraha

## 0.1.7 (2025-07-28)

### 🩹 Fixes

- **vue:** enable inheritAttrs for better attribute handling ([df95456](https://github.com/kedata-software/kedata-ui/commit/df95456))

### ❤️ Thank You

- Alfian Andi Nugraha @alfianandinugraha

## 0.1.6 (2025-07-20)

This was a version bump only, there were no code changes.

## 0.1.5 (2025-07-20)

This was a version bump only, there were no code changes.

## 0.1.4 (2025-07-20)

This was a version bump only, there were no code changes.

## 0.1.3 (2025-07-20)

This was a version bump only, there were no code changes.

## 0.1.2 (2025-07-20)

This was a version bump only, there were no code changes.

## 0.1.1 (2025-07-20)

This was a version bump only, there were no code changes.

## 0.1.0 (2025-07-20)

This was a version bump only, there were no code changes.

## 0.0.17 (2025-07-20)

### 🚀 Features

- **github:** add manual release workflow with version increment options ([2b02b01](https://github.com/kedata-software/kedata-ui/commit/2b02b01))
- **slots:** add text-left on select input value ([cfbc115](https://github.com/kedata-software/kedata-ui/commit/cfbc115))
- **tsconfig.base.json:** add path @kedata-ui/vue-icons ([61ad383](https://github.com/kedata-software/kedata-ui/commit/61ad383))
- **vue:** add vue components ([b420479](https://github.com/kedata-software/kedata-ui/commit/b420479))
- **vue:** setup storybook ([b88c0fe](https://github.com/kedata-software/kedata-ui/commit/b88c0fe))
- **vue:** add docs ([3b1f64b](https://github.com/kedata-software/kedata-ui/commit/3b1f64b))
- **vue:** support colorPalette in ErrorMessage ([adf5b6e](https://github.com/kedata-software/kedata-ui/commit/adf5b6e))
- **vue:** update docs ([1f1da70](https://github.com/kedata-software/kedata-ui/commit/1f1da70))
- **vue:** Add ColorInput component with associated types and stories ([ecacdca](https://github.com/kedata-software/kedata-ui/commit/ecacdca))

### 🩹 Fixes

- **nx:** add 'vue' to release projects list ([aabbbf3](https://github.com/kedata-software/kedata-ui/commit/aabbbf3))
- **vue:** fix colorPalette ([c6382f9](https://github.com/kedata-software/kedata-ui/commit/c6382f9))
- **vue:** update flow props ([4ce01a2](https://github.com/kedata-software/kedata-ui/commit/4ce01a2))
- **vue:** set default variant to 'subtle' in badgeSlots ([6021d93](https://github.com/kedata-software/kedata-ui/commit/6021d93))
- **vue:** add type annotation for event in keydown and click handlers ([569d75b](https://github.com/kedata-software/kedata-ui/commit/569d75b))
- **vue:** standardize quote style in type imports and definitions ([906a28f](https://github.com/kedata-software/kedata-ui/commit/906a28f))
- **vue:** Fix animation in sub menu ([75eb659](https://github.com/kedata-software/kedata-ui/commit/75eb659))
- **vue:** add type annotation for placement in useColorInput ([f222f15](https://github.com/kedata-software/kedata-ui/commit/f222f15))
- **vue-icons:** change entrypoint to ts ([e17b3cd](https://github.com/kedata-software/kedata-ui/commit/e17b3cd))

### ❤️ Thank You

- Alfian Andi Nugraha @alfianandinugraha

## 0.0.16 (2025-05-03)

### 🚀 Features

- **vue-icons:** using vite and vue-tsc to bundle vue-icons ([c749703](https://github.com/kedata-software/kedata-ui/commit/c749703))

### ❤️ Thank You

- Alfian Andi Nugraha @alfianandinugraha

## 0.0.15 (2025-05-03)

### 🚀 Features

- **react-icons:** add react-icons package ([eada3c7](https://github.com/kedata-software/kedata-ui/commit/eada3c7))
- **solid-modular-form:** add packages solid-modular-form ([e9a73c8](https://github.com/kedata-software/kedata-ui/commit/e9a73c8))
- **solid-modular-form:** split type for createModularForm params ([d5f38f6](https://github.com/kedata-software/kedata-ui/commit/d5f38f6))
- **solid-modular-form:** add project.json ([868214f](https://github.com/kedata-software/kedata-ui/commit/868214f))
- **vue-icons:** add packages vue-icons ([3f7ff70](https://github.com/kedata-software/kedata-ui/commit/3f7ff70))

### 🩹 Fixes

- **react-icons:** fix project name in project.json ([f18813e](https://github.com/kedata-software/kedata-ui/commit/f18813e))
- **vue-icons:** fix import entrypoint ([b7bf9a2](https://github.com/kedata-software/kedata-ui/commit/b7bf9a2))

### ❤️ Thank You

- Alfian Andi Nugraha @alfianandinugraha

## 0.0.14 (2025-04-23)

### 🚀 Features

- **solid:** slicing DatePicker ([d0bb1a3](https://github.com/kedata-software/kedata-ui/commit/d0bb1a3))
- **solid:** extend props div for badge ([9bb9f6e](https://github.com/kedata-software/kedata-ui/commit/9bb9f6e))
- **solid:** update props merger ([febdae0](https://github.com/kedata-software/kedata-ui/commit/febdae0))
- **solid:** support indeterminate checkbox ([0442042](https://github.com/kedata-software/kedata-ui/commit/0442042))
- **solid:** add `rootId` for Switch ([3785bc7](https://github.com/kedata-software/kedata-ui/commit/3785bc7))

### 🩹 Fixes

- **solid:** fix docs ([d8f05d1](https://github.com/kedata-software/kedata-ui/commit/d8f05d1))

### ❤️ Thank You

- Alfian Andi Nugraha @alfianandinugraha

## 0.0.13 (2025-04-17)

### 🚀 Features

- **slots,solid:** add darkable variant ([2e9b329](https://github.com/kedata-software/kedata-ui/commit/2e9b329))

### 🩹 Fixes

- **package.json:** lock version for scope zag-js ([469915d](https://github.com/kedata-software/kedata-ui/commit/469915d))
- **slots:** fix variance types ([a956f09](https://github.com/kedata-software/kedata-ui/commit/a956f09))
- **slots:** fix variant dialog position ([048c5c3](https://github.com/kedata-software/kedata-ui/commit/048c5c3))
- **slots,solid:** fix color palette swal alert ([4acea74](https://github.com/kedata-software/kedata-ui/commit/4acea74))
- **solid:** using derivied function instead of memo ([8dc751e](https://github.com/kedata-software/kedata-ui/commit/8dc751e))
- **solid:** fix password input data attrs ([94b9be6](https://github.com/kedata-software/kedata-ui/commit/94b9be6))

### ❤️ Thank You

- Alfian Andi Nugraha @alfianandinugraha

## 0.0.12 (2025-04-14)

### 🩹 Fixes

- **slots:** fix dark mode on dialog-body and dialog-header ([8f92783](https://github.com/kedata-software/kedata-ui/commit/8f92783))

### ❤️ Thank You

- Alfian Andi Nugraha @alfianandinugraha

## 0.0.11 (2025-04-14)

### 🚀 Features

- **slots:** support dark mode for data-table and fix button outline dark mode ([2859fe8](https://github.com/kedata-software/kedata-ui/commit/2859fe8))
- **slots,solid:** move args and add dark mode for label placement left ([4180b4b](https://github.com/kedata-software/kedata-ui/commit/4180b4b))

### ❤️ Thank You

- Alfian Andi Nugraha @alfianandinugraha

## 0.0.10 (2025-04-14)

### 🚀 Features

- **slots:** add dark theme in radio ([ac9567d](https://github.com/kedata-software/kedata-ui/commit/ac9567d))
- **slots:** support dark mode for input and text-input ([d263a07](https://github.com/kedata-software/kedata-ui/commit/d263a07))

### 🩹 Fixes

- **solid:** fix tsconfig.test.json moduleResolution ([3181e44](https://github.com/kedata-software/kedata-ui/commit/3181e44))

### ❤️ Thank You

- Alfian Andi Nugraha @alfianandinugraha

## 0.0.9 (2025-04-11)

### 🚀 Features

- **slots,solid:** add component swal-toast ([55c2f12](https://github.com/kedata-software/kedata-ui/commit/55c2f12))
- **solid:** setup test ([91162f6](https://github.com/kedata-software/kedata-ui/commit/91162f6))

### ❤️ Thank You

- Alfian Andi Nugraha @alfianandinugraha

## 0.0.8 (2025-04-10)

### 🩹 Fixes

- **slots,solid:** fix dialog position and responsive ([32ae9b0](https://github.com/kedata-software/kedata-ui/commit/32ae9b0))

### ❤️ Thank You

- Alfian Andi Nugraha @alfianandinugraha

## 0.0.7 (2025-04-10)

### 🚀 Features

- **solid:** add signal createResponsive ([1a04052](https://github.com/kedata-software/kedata-ui/commit/1a04052))

### ❤️ Thank You

- Alfian Andi Nugraha @alfianandinugraha

## 0.0.6 (2025-04-09)

### 🩹 Fixes

- **svg-icons:** add files in package.json ([ac5130d](https://github.com/kedata-software/kedata-ui/commit/ac5130d))

### ❤️ Thank You

- Alfian Andi Nugraha @alfianandinugraha

## 0.0.5 (2025-04-09)

### 🚀 Features

- **slots,solid:** add component pin-input ([dc9fad5](https://github.com/kedata-software/kedata-ui/commit/dc9fad5))

### 🩹 Fixes

- **solid:** remove @zag-js/react ([72ba7d8](https://github.com/kedata-software/kedata-ui/commit/72ba7d8))
- **solid:** fix return type from createControlledSignal ([62ee148](https://github.com/kedata-software/kedata-ui/commit/62ee148))

### ❤️ Thank You

- Alfian Andi Nugraha @alfianandinugraha

## 0.0.4 (2025-04-09)

### 🩹 Fixes

- **solid,solid-icons:** fix package.json exports import extension ([21d3728](https://github.com/kedata-software/kedata-ui/commit/21d3728))

### ❤️ Thank You

- Alfian Andi Nugraha @alfianandinugraha

## 0.0.3 (2025-04-09)

### 🩹 Fixes

- **packages:** fix tsup export extension ([4a21a25](https://github.com/kedata-software/kedata-ui/commit/4a21a25))

### ❤️ Thank You

- Alfian Andi Nugraha @alfianandinugraha

## 0.0.2 (2025-04-09)

### 🩹 Fixes

- **tailwind:** fix exports package.json ([4121e35](https://github.com/kedata-software/kedata-ui/commit/4121e35))

### ❤️ Thank You

- Alfian Andi Nugraha @alfianandinugraha

## 0.0.1 (2025-04-09)

### 🚀 Features

- **packages:** add target build for each package ([749297c](https://github.com/kedata-software/kedata-ui/commit/749297c))

### 🩹 Fixes

- **solid:** fix dts and type system ([a3cee4a](https://github.com/kedata-software/kedata-ui/commit/a3cee4a))

### ❤️ Thank You

- Alfian Andi Nugraha @alfianandinugraha