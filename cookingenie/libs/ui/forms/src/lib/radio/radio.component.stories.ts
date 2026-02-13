import type { Meta, StoryObj } from '@storybook/angular';
import { RadioComponent } from './radio.component';

import { within } from '@storybook/testing-library';
import { expect } from '@storybook/jest';

const meta: Meta<RadioComponent> = {
  component: RadioComponent,
  title: 'RadioComponent',
};
export default meta;
type Story = StoryObj<RadioComponent>;

export const Primary: Story = {
  args: {
    size: 'medium',
    label: '',
    value: '',
    checked: false,
    disable: false,
  },
};

export const Heading: Story = {
  args: {
    size: 'medium',
    label: '',
    value: '',
    checked: false,
    disable: false,
  }
};
