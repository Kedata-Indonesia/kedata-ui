import type { Meta, StoryObj } from '@storybook/react';
import { Button } from '../Button';
import { KiCheckSolid, KiPlusOutline } from '@kedataindo/react-icons';

const meta: Meta<typeof Button> = {
  title: 'Actions/Button',
  component: Button,
};

export default meta;
type Story = StoryObj<typeof Button>;

export const Default: Story = { args: { children: 'Button' } };
export const Outline: Story = { args: { variant: 'outline', children: 'Outline' } };
export const Text: Story = { args: { variant: 'text', children: 'Text' } };

export const Sizes: Story = {
  render: () => (
    <div className="flex items-center gap-2">
      <Button size="small">Small</Button>
      <Button size="medium">Medium</Button>
      <Button size="large">Large</Button>
    </div>
  ),
};

export const ColorPalettes: Story = {
  render: () => (
    <div className="flex flex-wrap gap-2">
      <Button colorPalette="primary">Primary</Button>
      <Button colorPalette="success">Success</Button>
      <Button colorPalette="danger">Danger</Button>
      <Button colorPalette="warning">Warning</Button>
      <Button colorPalette="info">Info</Button>
    </div>
  ),
};

export const WithIcon: Story = {
  args: {
    children: 'Save',
    startIcon: KiCheckSolid,
  },
};

export const Loading: Story = {
  args: {
    children: 'Loading',
    loading: true,
  },
};
