import type { Meta, StoryObj } from '@storybook/angular';
import { AvatarComponent, sizes, USER_PLACEHOLDER_IMAGE, USER_LABEL, roundedSizes } from './avatar.component';

const meta: Meta<AvatarComponent> = {
  component: AvatarComponent,
  title: 'Components/Avatar',
  tags: ['autodocs'],
  argTypes: {
    imagePath: {
      type: 'string',
      description: 'Image Url for User Profile Picture'
    },
    altText: {
      type: 'string',
      description: 'Alternate text for the image'
    },
    size: {
      options: sizes,
      control: { type: 'radio' },
      description: 'Avatar size for different use cases'
    },
    roundedClass: {
      options: roundedSizes,
      control: { type: 'radio' },
      description: 'Sizes for roundness'
    }
  }
};
export default meta;
type Story = StoryObj<AvatarComponent>;

export const Small: Story = {
  args: {
    imagePath: USER_PLACEHOLDER_IMAGE,
    altText: USER_LABEL,
    size: 'sm',
    roundedClass: 'full'
  },
};

export const Medium: Story = {
  args: {
    ...Small.args,
    size: 'md'
  },
};

export const Large: Story = {
  args: {
    ...Small.args,
    size: 'lg'
  },
};

export const ExtraLarge: Story = {
  args: {
    ...Small.args,
    size: 'xl'
  },
};
