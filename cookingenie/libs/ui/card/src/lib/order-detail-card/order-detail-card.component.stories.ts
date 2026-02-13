import type { Meta, StoryObj } from '@storybook/angular';
import { OrderDetailCardComponent } from './order-detail-card.component';

const meta: Meta<OrderDetailCardComponent> = {
  component: OrderDetailCardComponent,
  title: 'OrderDetailCardComponent',
};
export default meta;
type Story = StoryObj<OrderDetailCardComponent>;

export const Primary: Story = {
  args: {
    order: null,
  },
};
