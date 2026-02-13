import type { Meta, StoryObj } from '@storybook/angular';
import { CheckboxComponent } from './checkbox.component';

const meta: Meta<CheckboxComponent> = {
  component: CheckboxComponent,
  title: 'Components/Checkbox',
  tags: ['autodocs'],
  argTypes: {
    size: {
      name: 'Size',
      control: { type: 'radio' },
      options: ['small', 'medium', 'large']
    },
    label: {
      name: 'Label',
      type: 'string'
    },
    checked: {
      name: 'Checked',
      type: 'boolean'
    },
  }
};
export default meta;
type Story = StoryObj<CheckboxComponent>;

export const Primary: Story = {
  args: {
    size: 'medium',
    label: '',
    checked: false,
    disable: false,
  },
};

export const Heading: Story = {
  args: {
    size: 'medium',
    label: '',
    checked: false,
    disable: false,
  },
};
