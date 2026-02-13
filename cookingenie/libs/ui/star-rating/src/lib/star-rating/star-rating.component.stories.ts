import type { Meta, StoryObj } from '@storybook/angular';
import { StarRatingComponent } from './star-rating.component';

const meta: Meta<StarRatingComponent> = {
  component: StarRatingComponent,
  title: 'Components/Star Rating',
  tags: ['autodocs'],
  argTypes: {
    ratingChange: { action: 'outputChange' },
  }
};
export default meta;
type Story = StoryObj<StarRatingComponent>;

export const Primary: Story = {
  args: {
    rating: 0,
    maxRating: 5,
    roundingMethod: 'nearest',
    readyOnly: false,
  },
};
