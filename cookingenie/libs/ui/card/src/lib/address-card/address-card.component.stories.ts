import type { Meta, StoryObj } from '@storybook/angular';
import { AddressCardComponent } from './address-card.component';

import { within } from '@storybook/testing-library';
import { expect } from '@storybook/jest';

const meta: Meta<AddressCardComponent> = {
  component: AddressCardComponent,
  title: 'AddressCardComponent',
};
export default meta;
type Story = StoryObj<AddressCardComponent>;

export const Primary: Story = {
  // args: {
  //   title: '615 West Superior Avenue, Cleveland, OH - 44113',
  //   description: 'Turn left from American bank',
  //   icon: 'home-filled',
  //   selected: false,
  // },
};
