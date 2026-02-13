import type { Meta, StoryObj } from '@storybook/angular';
import { CustomizeChefSpecialCardComponent } from './customize-chef-special-card.component';

const meta: Meta<CustomizeChefSpecialCardComponent> = {
  component: CustomizeChefSpecialCardComponent,
  title: 'CustomizeChefSpecialCardComponent',
};
export default meta;
type Story = StoryObj<CustomizeChefSpecialCardComponent>;

export const Primary: Story = {
  args: {
    comboDetail: null,
  },
};
