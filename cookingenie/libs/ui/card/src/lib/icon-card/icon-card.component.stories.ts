import { Meta, StoryObj } from '@storybook/angular';
import { IconCardComponent } from './icon-card.component';

const meta: Meta<IconCardComponent> = {
  component: IconCardComponent,
  title: 'Cards/IconCardComponent',
};
export default meta;
type Story = StoryObj<IconCardComponent>;

export const Default: Story = {
  args: {
    IconName: 'shield-check',
    Title: 'Food safety and hygiene',
    Content: 'CookinGenie prioritizes safety! CDC & FDA guidelines followed, Genies value hygiene, vetted & ServSafe certified.',
  },
};


// export const Heading: Story = {
//   args: {
//     IconName: '',
//     Title: '',
//     Content: '',
//   },
//   play: async ({ canvasElement }) => {
//     const canvas = within(canvasElement);
//     expect(canvas.getByText(/icon-card works!/gi)).toBeTruthy();
//   },
// };
