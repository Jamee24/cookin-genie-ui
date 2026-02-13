import type { Meta, StoryObj } from '@storybook/angular';
import { BadgeComponent, themes } from './badge.component';

const meta: Meta<BadgeComponent> = {
  component: BadgeComponent,
  title: 'Components/Badge',
  tags: ['autodocs'],
  argTypes: {
    value: {
      name: 'Value',
      control: { type: 'number' },
      description: 'Badge value'
    },
    theme: {
      name: 'Theme',
      control: { type: 'radio' },
      description: 'Theme Options',
      options: themes
    }
  }
};
export default meta;
type Story = StoryObj<BadgeComponent>;

export const Primary: Story = {
  args: {
    value: 4,
    theme: 'primary'
  },
};

export const Secondary: Story = {
  args: {
    ...Primary.args,
    theme: 'secondary'
  },
};
