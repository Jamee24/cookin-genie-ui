import { moduleMetadata } from '@storybook/angular';
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { Meta, StoryObj } from '@storybook/angular';

import { within } from '@storybook/testing-library';
import { expect } from '@storybook/jest';
import { ButtonDirective } from './button.directive';
import { IconButtonDirective } from './icon-button.directive';
// import {Primary}  from './icon-button.stories.ts';
import * as Primary from './icon-button.stories';
import { IconsComponent } from '@cookingenie/icons';

const meta: Meta<ButtonDirective> = {
  component: ButtonDirective,
  title: 'Components/Buttons',
  decorators: [
    moduleMetadata({
      imports: [
        IconsComponent
      ]
    })
  ],
};
export default meta;
type Story = StoryObj<ButtonDirective>;

export const Default: Story = {
  argTypes: {
    kind: {
      options: [
        "primary",
        "primary-alt",
        "secondary",
        "secondary-alt",
        "success",
        "link",
        "link-alt",
        "ghost",
        "alert",
        "alert-primary",
        "alert-secondary",
        "alert-link",
        "default"
      ],
      defaultValue: "primary",
      control: { type: "select" },
      name: "Type"
    },
    size: {
      options: ["sm", "md", "lg", "xl"],
      defaultValue: "md",
      control: { type: "select" }
    },
    disabled: {
      type: "boolean"
    },
    block: {
      type: "boolean"
    },
    link: {
      type: "boolean",
      name: 'Link'
    },
    rounded: {
      options: ["sm", "md", "lg", 'xl', 'full'],
      control: { type: "select" },
      name: "Radius"
    }
  },
  args: {
    kind: "primary",
    size: "lg",
    disabled: false,
    block: false,
    link: false,
    rounded: 'xl',
  },
  parameters: {
    // layout: "centered"
  },
  render: (args: any) => ({
    template: `
    		<div class="tw-h-screen tw-w-full tw-flex tw-items-center tw-justify-center">
        <button
    			[cgButton]="kind"
    			[size]="size"
          [block]="block"
          [link]="link"
          [rounded]="rounded"
    			[disabled]="disabled">
    			Button
    		</button>
      </div>
    `,
    props: {
      ...args
    }
  }),
};


export const IconButton: Story = {
  argTypes: {
    kind: {
      options: [
        "primary",
        "secondary",
        "success",
        "link",
        "alert",
        "alert-primary",
        "alert-secondary",
        "alert-link",
        "default"
      ],
      defaultValue: "primary",
      control: { type: "select" },
      name: "Type"
    },
    size: {
      options: ["sm", "md", "lg", "xl"],
      defaultValue: "md",
      control: { type: "select" }
    },
    disabled: {
      type: "boolean"
    },
    rounded: {
      options: ["sm", "md", "lg", 'xl', 'full'],
      control: { type: "select" },
      name: "Radius"
    },
    iconButton: {
      type: "boolean",
      disable: true,
      name: 'Icon Only'
    },
  },
  args: {
    kind: "primary",
    size: "lg",
    disabled: false,
    iconButton: true,
    rounded: 'full',
  },
  parameters: {
    // layout: "centered"
  },
  render: (args: any) => ({
    template: `
    		<div class="tw-h-screen tw-w-full tw-flex tw-items-center tw-justify-center">
        <button
    			[cgButton]="kind"
    			[size]="size"
          [iconButton]="iconButton"
          [rounded]="rounded"
    			[disabled]="disabled">
    			<i-icon name="arrow-right-sm" width="tw-w-2.5" height="tw-w-2.5"></i-icon>
    		</button>
      </div>
    `,
    props: {
      ...args
    }
  }),
};

