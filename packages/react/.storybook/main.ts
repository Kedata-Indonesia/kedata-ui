import type { StorybookConfig } from '@storybook/react-vite';
import { resolve } from 'path';

const config: StorybookConfig = {
  stories: ['../src/**/*.stories.@(js|jsx|ts|tsx)'],
  addons: ['@storybook/addon-essentials'],
  framework: {
    name: '@storybook/react-vite',
    options: {},
  },
  viteFinal: async (config) => {
    config.resolve ??= {};
    config.resolve.alias ??= {};
    config.resolve.alias['@kedataindo/slots'] = resolve(
      __dirname,
      '../node_modules/@kedataindo/slots',
    );
    config.resolve.alias['@kedataindo/react-icons'] = resolve(
      __dirname,
      '../node_modules/@kedataindo/react-icons',
    );
    return config;
  },
};

export default config;
