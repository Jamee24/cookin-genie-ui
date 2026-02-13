import { moduleMetadata, type Meta, type StoryObj } from '@storybook/angular';
import { ToastrComponent } from './toastr.component';

import { within } from '@storybook/testing-library';
import { expect } from '@storybook/jest';
import { PositiionType } from './toastr.type';
import { IconsComponent } from '@cookingenie/icons';
import { CommonModule } from '@angular/common';
import { ButtonModule } from '@cookingenie/button';
import { ToastrService } from './toastr.service';
import { APP_INITIALIZER } from '@angular/core';

function toastrServiceFactory(toastrService: ToastrService) {
  return () => toastrService;
}
// const service = new ToastrService();

const meta: Meta<ToastrComponent> = {
  component: ToastrComponent,
  title: 'Components/Toastr',
  decorators: [
    moduleMetadata({
      imports: [CommonModule, IconsComponent, ButtonModule],
      providers: [
        {
          provide: APP_INITIALIZER,
          useFactory: toastrServiceFactory,
          deps: [ToastrService]
        }
      ]
    }),
  ],
};
export default meta;
type Story = StoryObj<ToastrComponent>;

export const Primary: Story = {
  render: (args: any) => ({
    template: `
        // <button cgButton>Show Toast</button>
        // <cg-toastr [maxItems]="maxItems" [isGlobal]="isGlobal" [queueAlerts]="true"></cg-toastr>
    `,
  }),

  argTypes: {
    isGlobal: {
      type: 'boolean'
    },
    delay: {
      type: 'number'
    },
    queueAlerts: {
      type: 'boolean'
    },
    keepOnRouteChange: {
      type: 'boolean'
    },
    maxItems: {
      type: 'number'
    },
    position: {
      control: { type: 'select' },
      options: [PositiionType.TopCenter, PositiionType.TopLeft, PositiionType.TopRight, PositiionType.BottomCenter, PositiionType.BottomLeft, PositiionType.BottomRight],
    },
    icon: {
      type: 'string'
    }
  },
  // args: {
  //   id: 'This is Modal Heading',
  //   dialogHeaderContent: 'This is Modal Header Content',
  // }
  args: {
    id: '',
    isGlobal: false,
    delay: 30000000,
    queueAlerts: false,
    keepOnRouteChange: false,
    maxItems: 1,
    position: PositiionType.TopCenter,
    icon: '',
  },
};

// export const Heading: Story = {
//   args: {
//     id: '',
//     isGlobal: false,
//     delay: 30000000,
//     queueAlerts: false,
//     keepOnRouteChange: false,
//     maxItems: 1,
//     position: PositiionType.TopCenter,
//     icon: '',
//   },
//   play: async ({ canvasElement }) => {
//     const canvas = within(canvasElement);
//     expect(canvas.getByText(/toastr works!/gi)).toBeTruthy();
//   },
// };
