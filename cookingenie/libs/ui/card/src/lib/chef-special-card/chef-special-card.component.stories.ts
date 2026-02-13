import type { Meta, StoryObj } from '@storybook/angular';
import { ChefSpecialCardComponent } from './chef-special-card.component';

const meta: Meta<ChefSpecialCardComponent> = {
  component: ChefSpecialCardComponent,
  title: 'Cards/Chef Special Card',
  tags: ['autodocs'],
  argTypes: {
    name: {
      name: 'Chef Special Name',
      description: 'Name of Chef Special Dish'
    },
    description: {
      name: 'Dish Description'
    },
    dishImagePath: {
      name: 'Dish Image'
    },
    rating: {
      name: 'Dish Rating',
      control: { type: 'number', min: 0, max: 5, step: 0.5}
    },
    isAddedToCart: {
      name: 'Is dish added to cart',
      control: { type: 'boolean' }
    },
    priceOptions: {
      name: 'Chef Special Price/Person Options',
      control: { type: 'object' }
    },
    showChefInfo: {
      name: 'Show Chef Info',
      control: { type: 'boolean' }
    },
    chef: {
      name: 'Chef Name',
    },
    chefRating: {
      name: 'Chef Rating',
      control: { type: 'number', min: 0, max: 5, step: 0.5}
    },
    chefImagePath: {
      name: 'Chef Image',
      control: { type: 'string'}
    },
    chefNextAvailability: {
      name: 'Chef\'s Next Availability',
      control: { type: 'date' }
    },
    addToCart: {
      action: 'addToCart',
      name: 'Add Dish to Cart',
      description: 'Action handler for adding dish to cart'
    }
  }
};
export default meta;
type Story = StoryObj<ChefSpecialCardComponent>;

const options = [
  {
    portion: 2,
    price: 0,
    isCartPortion: true,
  },
  {
    portion: 3,
    price: 0,
    isCartPortion: false,
  },
  {
    portion: 4,
    price: 0,
    isCartPortion: false,
  },
  {
    portion: 5,
    price: 0,
    isCartPortion: false,
  },
  {
    portion: 6,
    price: 0,
    isCartPortion: false,
  },
  {
    portion: 7,
    price: 0,
    isCartPortion: false,
  },
  {
    portion: 8,
    price: 0,
    isCartPortion: false,
  },
  {
    portion: 12,
    price: 0,
    isCartPortion: false,
  },
  {
    portion: 13,
    price: 0,
    isCartPortion: false,
  },
  {
    portion: 14,
    price: 0,
    isCartPortion: false,
  },
  {
    portion: 15,
    price: 0,
    isCartPortion: false,
  },
];

export const Primary: Story = {
  args: {
    name: 'Fall Inspired 3 Course Dinner',
    description: '1 entrée, 1 side, 1 dessert',
    rating: 5.0,
    dishImagePath: './assets/images/default/placeholder.jpg',
    isAddedToCart: false,
    priceOptions: options,
    chef: 'Rohtash Sethi',
    chefRating: 4.5,
    chefImagePath: './assets/images/default/placeholder2.jpg',
    chefNextAvailability: '10/25/2023'
  },
};

export const ChefSpecialAddedToCart: Story = {
  args: {
    ...Primary.args,
    isAddedToCart: true
  }
};
