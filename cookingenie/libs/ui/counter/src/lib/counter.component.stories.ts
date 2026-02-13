import type { Meta, StoryObj } from '@storybook/angular';
import { CounterComponent } from './counter.component';

import { within } from '@storybook/testing-library';
import { expect } from '@storybook/jest';

const meta: Meta<CounterComponent> = {
  component: CounterComponent,
  title: 'Components/Counter',
  argTypes: {
    // minCount: {
    //   control: { type: 'number' }
    // },
    maxCount: {
      control: { type: 'number', min: 2, max: 20 }
    }
  },
};
export default meta;
type Story = StoryObj<CounterComponent>;

export const Default: Story = {
  args: {
    maxCount: 16,
  },
  parameters: {
    layout: 'centered'
  },
  render: (args: any) => ({
    template: `<div class="tw-w-36"><cg-counter [maxCount]="maxCount"></cg-counter></div>`,
    props: { ...args }
  }),
};
