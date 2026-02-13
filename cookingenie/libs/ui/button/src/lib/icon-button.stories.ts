import { moduleMetadata } from '@storybook/angular';
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { Meta, StoryObj } from '@storybook/angular';

import { within } from '@storybook/testing-library';
import { expect } from '@storybook/jest';
import { ButtonDirective } from './button.directive';
import { IconButtonDirective } from './icon-button.directive';
import { IconsComponent } from '@cookingenie/icons';
import { ButtonModule } from './button.module';

const meta: Meta<IconButtonDirective> = {
  component: IconButtonDirective,
  title: 'Components/Button-Icon',
  decorators: [
    moduleMetadata({
      imports: [
        ButtonModule,
        IconsComponent
      ]
    })
  ],
};
export default meta;
type Story = StoryObj<IconButtonDirective>;

export const Primary: Story = {
  argTypes: {
    kind: {
      options: [
        "primary",
        "default"
      ],
      control: { type: "select" },
      name: "Type"
    },
    size: {
      options: ["sm", "md", "lg", "xl"],
      control: { type: "select" }
    },
    disabled: {
      type: "boolean"
    },
  },
  args: {
    kind: "default",
    size: "md",
    disabled: false,
  },
  parameters: {
    layout: "centered"
  },
  render: (args: any) => ({
    template: `
    <button
    [cgIconButton]="kind"
    [size]="size"
    [disabled]="disabled">
    <i-icon name="arrow-right-sm" width="tw-w-2.5" height="tw-w-2.5"></i-icon>
  </button>
    `,
    props: {
      ...args
    }
  }),
};
