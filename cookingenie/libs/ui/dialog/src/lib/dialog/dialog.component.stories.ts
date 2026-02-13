import { ButtonModule } from '@cookingenie/button';
import { moduleMetadata, type Meta, type StoryObj } from '@storybook/angular';
import { DialogComponent } from './dialog.component';

import { within } from '@storybook/testing-library';
import { expect } from '@storybook/jest';
import { IconsComponent } from '@cookingenie/icons';
import { CommonModule } from '@angular/common';

const meta: Meta<DialogComponent> = {
  component: DialogComponent,
  title: 'Components/Dialog',
  tags:['autodocs'],
  decorators: [
    moduleMetadata({
      imports: [CommonModule, IconsComponent, ButtonModule],
    }),
  ],
};
export default meta;
type Story = StoryObj<DialogComponent>;

export const Default: Story = {
  argTypes: {
    size: {
      defaultValue: "md",
      options: ["sm", "md", "lg"],
      control: "select"
    },
    isOpen: {
      defaultValue: true,
      control: {
        type: 'boolean',
      },
    }
  },
  // args: {
  //   dialogTitle: 'This is Modal Heading',
  //   dialogHeaderContent: 'This is Modal Header Content',
  //   // isOpen: true,
  // }
};
Default.args = {
  isOpen: true,
  dialogTitle: 'This is Modal Heading',
  dialogHeaderContent: 'This is Modal Header Content',
}

export const Functional = {
  render: (args: any) => ({
    template: `
  <button cgButton (click)="cgModal.openModal()">Open Modal</button>
  <cg-dialog #cgModal [dialogTitle]="'My Dummy Modal'" [dialogHeaderContent]="'Order from LaMont Denny or swap to Wade Warren'">
  This should be rendered in content selection of ng-content inside Body
  <ng-container footer>This should be rendered in content selection of ng-content inside Footer</ng-container>
</cg-dialog>`,
  }),
  argTypes: {
    size: {
      defaultValue: "md",
      options: ["sm", "md", "lg"],
      control: "select"
    },
  },
  args: {
    dialogTitle: 'This is Modal Heading',
    dialogHeaderContent: 'This is Modal Header Content',
  }
};


// export const Heading: Story = {
//   args: {
//     size: 'md',
//     dialogTitle: '',
//     dialogHeaderContent: '',
//     isOpen: false,
//   },
//   play: async ({ canvasElement }) => {
//     const canvas = within(canvasElement);
//     expect(canvas.getByText(/dialog works!/gi)).toBeTruthy();
//   },
// };

// const Template = (args: any) => ({
//   template: `
//   <button (click)="cgModal.openModal()">Open Modal</button>
//   <cg-dialog #cgModal [dialogTitle]="'My Dummy Modal'" [dialogHeaderContent]="'Order from LaMont Denny or swap to Wade Warren'">
//   This should be rendered in content selection of ng-content inside Body
//   <ng-container footer>This should be rendered in content selection of ng-content inside Footer</ng-container>
// </cg-dialog>`,
//   context: args,
// });

// export const Loading = Template.bind({});


// const Template: Story<DialogComponent> = args => ({
//   props: args,
// });

// export const Primary = Template.bind({});

// export const Disabled = Template.bind({});
// Disabled.args = {
//   disabled: true,
// }
