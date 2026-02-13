import { type Meta, type StoryObj } from '@storybook/angular';
import { PricePersonDropdownComponent, sizes } from './price-person-dropdown.component';

const meta: Meta<PricePersonDropdownComponent> = {
  tags: ['autodocs'],
  component: PricePersonDropdownComponent,
  title: 'Dropdown/Price & Person Dropdown',
  argTypes: {
    options: {
      control: { type: 'object' },
      defaultValue: [],
      description: 'List of dropdown options'
    },
    defaultOption: {
      control: { type: 'object' },
      defaultValue: undefined,
      description: 'Default dropdown option for initial state'
    },
    dishAddedToCart: {
      control: { type: 'boolean' },
      defaultValue: false,
      description: 'Flag to detect if the dish is added to Cart'
    },
    size: {
      options: sizes,
      control: { type: 'radio' },
      defaultValue: 'lg',
      description: 'Dropdown size: lg for Chef Detail & Card; sm for Order Summary'
    },
    selectionChange: {
      action: 'selectionChange',
      name: 'Selection Change',
      description: 'Action handler for dropdown selection change'
    }
  }
};
export default meta;
type Story = StoryObj<PricePersonDropdownComponent>;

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

export const Large: Story = {
  args: {
    options,
    defaultOption: options[1],
    dishAddedToCart: false,
    size: 'lg'
  },
};

export const Small: Story = {
  args: {
    ...Large.args,
    size: 'sm'
  },
};

export const DishAddedToCart: Story = {
  args: {
    ...Large.args,
    dishAddedToCart: true
  },
};

export const DishAddedToCartSmall: Story = {
  args: {
    ...Small.args,
    dishAddedToCart: true
  },
};
