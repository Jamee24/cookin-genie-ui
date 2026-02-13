import { moduleMetadata, type Meta, type StoryObj } from '@storybook/angular';

import { TagComponent } from '@cookingenie/tag';
import { IconsComponent } from '@cookingenie/icons';

import { ChefCardComponent } from './chef-card.component';

const meta: Meta<ChefCardComponent> = {
  component: ChefCardComponent,
  title: 'Cards/Chef Card',
  decorators: [
    moduleMetadata({
      imports: [
        TagComponent,
        IconsComponent
      ]
    })
  ],
  argTypes: {
    name: {
      name: 'Name'
    },
    cuisine: {
      name: 'Cuisines',
      control: { type: 'object' }
    },
    rating: {
      name: 'Rating',
      defaultValue: 0,
      control: { type: 'number', min: 0, max: 5, step: 1}
    },
    reviewCount: {
      name: 'Review Count',
      defaultValue: 0,
      control: { type: 'number', step: 1}
    },
    chefTag: {
      name: 'Chef Tag'
    },
    imagePath: {
      name: 'Chef Image Path'
    },
    minimumOrderValue: {
      name: 'Minimum order value',
      control: { type: 'range', min: 0, step: 1 }
    },
    nextAvailability: {
      name: 'Next Availability',
      control: { type: 'date' }
    },
    chefLocation: {
      name: 'Chef Location',
    },
    newExplorChefUI: {
      name: 'Card UI Type',
    }
  }
};
export default meta;
type Story = StoryObj<ChefCardComponent>;

export const Primary: Story = {
  args: {
    name: 'Rohtash Sethi',
    rating: 5,
    reviewCount: 250,
    chefLocation: 'OH',
    cuisine: ['American', 'Chinese', 'Thai', 'Mexican'],
    nextAvailability: '10/25/2023',
    minimumOrderValue: 99,
    imagePath: './assets/images/default/placeholder.jpg',
    newExplorChefUI: false,
  },
  render: (args: any) => ({
    template: `
      <div class="${!args.newExplorChefUI ? 'tw-w-96' : ''}">
        <cg-chef-card [name]="'Rohtash Sethi'" [imagePath]="'/assets/images/default/placeholder.jpg'" [chefLocation]="'Ohio'" [cuisine]="['American', 'Chinese', 'Thai', 'Mexican']" [nextAvailability]="'10/25/2024'" [minimumOrderValue]="150" [rating]="3.99" [reviewCount]="250" [newExplorChefUI]="${args.newExplorChefUI}"></cg-chef-card>
      </div>
  `,
    props: {
      ...args
    }
  }),
};
