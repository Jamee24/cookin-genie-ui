import { moduleMetadata, type Meta, type StoryObj } from '@storybook/angular';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';

import { FilterCardComponent } from './filter-card.component';
import { FilterCategory } from '@cookingenie/utility';

const meta: Meta<FilterCardComponent> = {
  component: FilterCardComponent,
  tags: ['autodocs'],
  decorators: [
    moduleMetadata({
      imports: [BrowserAnimationsModule],
    }),
  ],
  title: 'Cards/Filter Card',
  argTypes: {
    filters: {
      name: 'Filters',
      description: 'Filter Categories List',
      control: { type: 'object' },
    },
    selectedFilters: {
      name: 'Selected Filters',
      description: 'Selected filters object',
      control: { type: 'object' },
    },
    filterChanged: {
      action: 'fliterChanged',
      name: 'Filter Changed',
      description: 'Action handler for filter selection changes',
    },
    filterCleared: {
      action: 'fliterCleared',
      name: 'Filter Cleared',
      description: 'Action handler for filter cleared by category',
    },
  },
};
export default meta;
type Story = StoryObj<FilterCardComponent>;

const categories: FilterCategory[] = [
  {
    id: 'availableDate',
    name: 'Chef Availability',
    show: false,
    displayType: 'date',
    order: 0,
    options: [],
  },
  {
    id: 'categoryId',
    name: 'Categories',
    show: true,
    displayType: 'checkbox',
    order: 2,

    options: [
      {
        id: 'f62cb8ad-9690-11eb-bc89-0242ac120006',
        name: 'Package',
        category: 'categoryId',
        isSelected: true,
        count: 6,
      },
      {
        id: '2918b82b-6013-4fed-947b-34db09ff8b9b',
        name: 'Brunch',

        category: 'categoryId',
        isSelected: false,
        count: 4,
      },
    ],
  },
  {
    id: 'cuisineId',
    name: 'Cuisines',
    show: true,
    displayType: 'checkbox',
    order: 1,
    options: [
      {
        id: 'f62cb8ad-9690-11eb-bc89-0242ac120006',
        name: 'American',

        category: 'cuisineId',
        isSelected: true,
        count: 6,
      },
      {
        id: '2918b82b-6013-4fed-947b-34db09ff8b9b',
        name: 'BBQ',

        category: 'cuisineId',
        isSelected: true,
        count: 4,
      },
    ],
  },
  {
    id: 'tagId',
    name: 'Food Tags',
    show: false,
    displayType: 'checkbox',
    order: 3,

    options: [
      {
        id: 'f62cb8ad-9690-11eb-bc89-0242ac120006',
        name: 'Dairy Free',

        category: 'tagId',
        isSelected: true,
        count: 6,
      },
      {
        id: '2918b82b-6013-4fed-947b-34db09ff8b9b',
        name: 'Gluten Free',

        category: 'tagId',
        isSelected: false,
        count: 4,
      },
    ],
  },
  {
    id: 'serviceId',
    name: 'Service Style',
    show: false,
    displayType: 'checkbox',
    order: 4,

    options: [
      {
        id: 'f62cb8ad-9690-11eb-bc89-0242ac120006',
        name: 'Family Style',

        category: 'serviceId',
        isSelected: true,
        count: 6,
      },
      {
        id: '2918b82b-6013-4fed-947b-34db09ff8b9b',
        name: 'Plating',

        category: 'serviceId',
        isSelected: false,
        count: 4,
      },
      {
        id: '2918b82b-6013-4fed-947b-34db09ff8b9b',
        name: 'Full Service',

        category: 'serviceId',
        isSelected: false,
        count: 4,
      },
    ],
  },
];

export const Primary: Story = {
  args: {
    filters: categories,
  },
};
