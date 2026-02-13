import type { Meta, StoryObj } from '@storybook/angular';
import { FloatingCartComponent } from './floating-cart.component';

const meta: Meta<FloatingCartComponent> = {
  component: FloatingCartComponent,
  title: 'Cards/Floating Cart',
  tags: ['autodocs'],
  argTypes: {
    title: {
      name: 'Cart Title',
      description: 'Cart Title can be Chef Name or Gift Card'
    },
    thumbnailPath: {
      name: 'Thumbnail',
    },
    items: {
      name: 'Items',
      description: 'Number of items in the cart',
      control: { type: 'number', min: 0, step: 1 }
    },
    value: {
      name: 'Cart Value',
      description: 'Total cart value',
      control: { type: 'number', min: 0, step: 1 }
    },
    showViewMenu: {
      name: 'Show View Menu',
      control: { type: 'boolean' }
    },
    cartAction: {
      name: 'Cart Action',
      action: 'cartAction',
    }
  }
};
export default meta;
type Story = StoryObj<FloatingCartComponent>;

export const Dish: Story = {
  args: {
    title: 'Rohtash Sethi',
    items: 3,
    value: 238,
    showViewMenu: true,
    thumbnailPath: './assets/images/default/placeholder2.jpg'
  },
};

export const GiftCard: Story = {
  args: {
    title: 'Gift Card',
    items: 1,
    value: 99,
    showViewMenu: false,
    thumbnailPath: './assets/images/default/placeholder2.jpg'
  },
};
