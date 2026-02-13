import type { Meta, StoryObj } from '@storybook/angular';
import { ToggleComponent } from './toggle.component';

import { within } from '@storybook/testing-library';
import { expect } from '@storybook/jest';

const meta: Meta<ToggleComponent> = {
  component: ToggleComponent,
  title: 'Components/Toggle',
};
export default meta;
type Story = StoryObj<ToggleComponent>;

export const Primary: Story = {
  args: {
    size: 'medium',
    label: 'label',
    value: false,
  },
};

export const Heading: Story = {
  args: {
    size: 'medium',
    label: 'label',
    value: false,
  }
};
