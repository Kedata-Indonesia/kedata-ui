import type { Meta, StoryObj } from '@storybook/react';
import { TextInput } from '../TextInput';
import { KiSearchOutline } from '@kedataindo/react-icons';

const meta: Meta<typeof TextInput> = {
  title: 'Form/TextInput',
  component: TextInput,
};

export default meta;
type Story = StoryObj<typeof TextInput>;

export const Default: Story = { args: { placeholder: 'Type something...' } };
export const WithStartIcon: Story = {
  args: { placeholder: 'Search...', startIcon: KiSearchOutline },
};
export const Invalid: Story = {
  args: { placeholder: 'Invalid', invalid: true },
};
export const Disabled: Story = {
  args: { placeholder: 'Disabled', disabled: true },
};
