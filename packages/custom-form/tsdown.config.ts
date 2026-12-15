import { defineConfig } from 'tsdown'

export default defineConfig({
  entry: {
    index: 'src/index.ts',
    react: 'src/react.ts',
    vue: 'src/vue.ts',
    solid: 'src/solid.ts',
    iframe: 'src/iframe.ts',
  },
  format: ['esm', 'cjs'],
  dts: true,
  minify: false,
  clean: true,
  external: ['react', 'vue', 'solid-js'],
  target: 'es2021',
})
