import type { Meta, StoryObj } from '@storybook/angular';
import { ReadMoreComponent } from './read-more.component';

const meta: Meta<ReadMoreComponent> = {
  component: ReadMoreComponent,
  title: 'Misc/Read More',
  tags: ['autodocs'],
  argTypes: {
    text: {
      name: 'Text',
      type: 'string'
    },
    clipLength: {
      name: 'Clip Length',
      description: 'Max length of text after which you need to clip the text and display Read More button.',
      type: 'number'
    }
  }
};
export default meta;
type Story = StoryObj<ReadMoreComponent>;

const largeText = 'dmdksmdskdmdkmkdmkmmsakdmklsamdklsdmksldmksdmskdmksdmskldmskmcksdcmdsklcklcdskvndskvndklsv dskcndskcnslcndskcndsklcmsdkmc kd dkmd kdmckdsc dskcdscn dskc dskc dskcdskc dkcdckldmckdscm';

export const Primary: Story = {
  args: {
    text: largeText,
    clipLength: 300,
  },
};
