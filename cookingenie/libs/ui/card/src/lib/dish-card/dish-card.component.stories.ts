import type { Meta, StoryObj } from '@storybook/angular';
import { DishCardComponent } from './dish-card.component';

const meta: Meta<DishCardComponent> = {
  component: DishCardComponent,
  title: 'Cards/Dish Card',
  tags: ['autodocs'],
  argTypes: {
    title: {
      name: 'Title',
      description: 'Dish Name',
      type: 'string'
    },
    description: {
      name: 'Description',
      description: 'Dish Description',
      type: 'string'
    },
    subDescription: {
      name: 'Sub Description',
      description: 'Used for dish ingredients',
      type: 'string'
    },
    isAddedToCart: {
      name: 'Is Added to Cart',
      type: 'boolean'
    },
    priceOptions: {
      name: 'Price Options',
      description: 'List for dish prices per person',
      control: { type: 'object' }
    },
    showChefInfo: {
      name: 'Show Chef Info',
      type: 'boolean'
    },
    addToCart: {
      name: 'Add to Cart',
      action: 'addToCart'
    }


  }
};
export default meta;
type Story = StoryObj<DishCardComponent>;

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
    title: 'Creamy Mushroom Risotto',
    description: 'Indulge in the creamy delight of perfectly cooked Arborio rice blended with earthy mushrooms, enriched with a velvety Parmesan-infused sauce.',
    subDescription: 'Arborio rice | mushrooms | chicken | white wine | onion | garlic | butter | Parmesan cheese',
    isAddedToCart: false,
    priceOptions: options,
    showChefInfo: false,
  },
};

export const WithChefInfo: Story = {
  args: {
    ...Primary.args,
    showChefInfo: true,
    chef: 'Rohtash Sethi',
    chefRating: 4.5,
    chefImagePath: './assets/images/default/placeholder2.jpg',
    chefNextAvailability: '10/25/2023'
  },
};

export const AddedToCart: Story = {
  args: {
    ...Primary.args,
    isAddedToCart: true
  },
};

export const AddedToCartWithChefInfo: Story = {
  args: {
    ...WithChefInfo.args,
    isAddedToCart: true
  },
};

