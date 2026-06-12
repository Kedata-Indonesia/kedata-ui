import type { Meta, StoryObj } from '@storybook/react';
import { Badge } from '../Badge';

const meta: Meta<typeof Badge> = {
  title: 'Display/Badge',
  component: Badge,
};

export default meta;
type Story = StoryObj<typeof Badge>;

export const Default: Story = { args: { children: 'Badge' } };
export const Primary: Story = { args: { children: 'Primary', colorPalette: 'primary' } };
export const Danger: Story = { args: { children: 'Danger', colorPalette: 'danger' } };
export const Success: Story = { args: { children: 'Success', colorPalette: 'success' } };
