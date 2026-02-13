import type { Meta, StoryObj } from '@storybook/angular';
import { ContactUsCardComponent } from './contact-us-card.component';

const meta: Meta<ContactUsCardComponent> = {
  component: ContactUsCardComponent,
  title: 'ContactUsComponent',
};
export default meta;
type Story = StoryObj<ContactUsCardComponent>;

export const Primary: Story = {
  args: {
      title: 'Call us',
      description: 'We are here to listen. Drop us a line and lets connect.',
      value:'(833) 436-4387'
  },
}
