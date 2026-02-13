import type { Meta, StoryObj } from '@storybook/angular';
import { ChefCardHomeComponent } from './chef-card-home.component';

const meta: Meta<ChefCardHomeComponent> = {
  component: ChefCardHomeComponent,
  title: 'Cards/ChefCardHomeComponent',
};
export default meta;
type Story = StoryObj<ChefCardHomeComponent>;

export const Default: Story = {
  args: {
    IconName: 'star',
    ChefImage: './assets/images/default/placeholder2.jpg',
    ChefName: 'Jhon Doe',
    ChefRating: 4.5,
    ChefJobsDone: 50,
  },
};
