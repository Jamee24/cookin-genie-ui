import type { Meta, StoryObj } from '@storybook/angular';
import { GiftCardComponent } from './gift-card.component';

const meta: Meta<GiftCardComponent> = {
  component: GiftCardComponent,
  title: 'Cards/Gift Card',
  tags: ['autodocs'],
  argTypes: {
    imagePath: {
      name: 'Thumbnail',
      description: 'Gift card thumbnail image',
    },
    title: {
      name: 'Title',
      description: 'Gift card title'
    },
    cardAction: {
      name: 'Card Action',
      action: 'cardAction'
    }
  }
};
export default meta;
type Story = StoryObj<GiftCardComponent>;

export const Primary: Story = {
  args: {
    imagePath: './assets/images/default/placeholder.jpg',
    title: 'Mother\'s Day'
  },
};
