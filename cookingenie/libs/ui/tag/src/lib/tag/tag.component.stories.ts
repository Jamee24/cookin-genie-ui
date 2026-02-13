import type { Meta, StoryObj } from '@storybook/angular';
import { LobelSizes, TagComponent, themes, TagFontWeights } from './tag.component';

import { within } from '@storybook/testing-library';
import { expect } from '@storybook/jest';

const meta: Meta<TagComponent> = {
  component: TagComponent,
  title: 'Misc/Tag',
  argTypes: {
    label: {
      control: { type: 'text' }
    },
    theme: {
      options: themes,
      control: { type: 'radio' },
    },
    size: {
      options: LobelSizes,
      control: { type: 'radio' },
    },
    fontWeight: {
      options: TagFontWeights,
      control: { type: 'radio' },
    }
  },
};
export default meta;
type Story = StoryObj<TagComponent>;

export const Primary: Story = {
  args: {
    label: 'American',
    theme: 'primary',
    size: 'sm',
    fontWeight: 'medium',
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const tagEl = canvas.getByText('American');
    expect(tagEl).toBeTruthy();
  },
};

export const Inverted: Story = {
  args: {
    label: 'Kitchen Boss',
    theme: 'inverted',
    size: 'sm',
    fontWeight: 'medium',
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const tagEl = canvas.getByText('Kitchen Boss');
    expect(tagEl).toBeTruthy();
  },
};
