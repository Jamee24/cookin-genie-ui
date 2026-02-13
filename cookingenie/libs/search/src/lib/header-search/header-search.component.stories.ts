import { moduleMetadata, type Meta, type StoryObj } from '@storybook/angular';
import { HeaderSearchComponent } from './header-search.component';

import { within } from '@storybook/testing-library';
import { expect } from '@storybook/jest';
import { SearchComponent } from '../search/search.component';
import { IconsComponent } from '@cookingenie/icons';

const meta: Meta<HeaderSearchComponent> = {
  component: HeaderSearchComponent,
  title: 'Components/Search',
  tags: ['autodocs'],
  decorators: [
    moduleMetadata({
      imports: [
        SearchComponent,
        IconsComponent
      ]
    })
  ],
};
export default meta;
type Story = StoryObj<HeaderSearchComponent>;

export const Default: Story = {
  argTypes: {
    searchType: {
      options: [
        "compact",
      ],
      control: { type: "select" },
    }
  },
  args: {
    searchType: 'compact'
  },
  render: (args: any) => ({
    template: `
      <div class="searchCompact tw-w-96">
        <cg-search [searchType]="searchType"></cg-search>
      </div>
  `,
    props: {
      ...args
    }
  }),
};

export const Main: Story = {
  argTypes: {
    searchType: {
      options: [
        "full",
      ],
      control: { type: "select" },
    }
  },
  args: {
    searchType: 'full'
  },
  render: (args: any) => ({
    template: `
    <div class="searchWrapper tw-flex tw-justify-center">
    <div class="searchContainer">
      <cg-search [searchType]="searchType" (emitSelectedDate)="onSelectDateCalender($event)" #cgSearchContainer></cg-search>
    </div>
  </div>
  `,
  styles: [
    `
      .searchWrapper .searchContainer {
        max-width: 1010px;
        width: 100%;
      }
    `,
  ],
    props: {
      ...args
    }
  }),
};
