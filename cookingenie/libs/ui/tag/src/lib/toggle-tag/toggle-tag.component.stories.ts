import type { Meta, StoryObj } from '@storybook/angular';
import { ToggleTagComponent } from './toggle-tag.component';

const meta: Meta<ToggleTagComponent> = {
  component: ToggleTagComponent,
  title: 'Misc/Toggle Tag',
  argTypes: {
    tagClicked: {
      action: 'tagClicked',
      name: 'Tag Click',
      description: 'Action handler for tag click'
    }
  }
};
export default meta;
type Story = StoryObj<ToggleTagComponent>;

export const Readonly: Story = {
  args: {
    id: '1',
    label: 'American',
  },
};

export const Selectable: Story = {
  args: {
    id: '1',
    label: 'American',
    selectable: true,
    selected: false,
  },
};
