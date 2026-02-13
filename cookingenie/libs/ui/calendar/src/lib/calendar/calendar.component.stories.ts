import type { Meta, StoryObj } from '@storybook/angular';
import { componentWrapperDecorator } from '@storybook/angular';
import { CalendarComponent } from './calendar.component';

import { within } from '@storybook/testing-library';
import { expect } from '@storybook/jest';
import { addDays, format } from 'date-fns';

const currentDate = new Date();
const days = 2;
const availability = [
  {
    "calenderDate": format(addDays(new Date(), 4), "yyyy-MM-dd'T'HH:mm:ss").toString(),
    "weekDayName": format(new Date(addDays(new Date(), 4)), 'EEE').toString(),
    "date": format(addDays(new Date(), 4), "MM/dd/yyyy").toString(),
    "month": format(new Date(addDays(new Date(), 4)), 'MMM').toString(),
    "day": Number(format(new Date(addDays(new Date(), 4)), 'd'))
  },
  {
    "calenderDate": format(addDays(new Date(), 15), "yyyy-MM-dd'T'HH:mm:ss").toString(),
    "weekDayName": format(new Date(addDays(new Date(), 15)), 'EEE').toString(),
    "date": format(addDays(new Date(), 15), "MM/dd/yyyy").toString(),
    "month": format(new Date(addDays(new Date(), 15)), 'MMM').toString(),
    "day": Number(format(new Date(addDays(new Date(), 15)), 'd'))
  },
  {
    "calenderDate": format(addDays(new Date(), 25), "yyyy-MM-dd'T'HH:mm:ss").toString(),
    "weekDayName": format(new Date(addDays(new Date(), 25)), 'EEE').toString(),
    "date": format(addDays(new Date(), 25), "MM/dd/yyyy").toString(),
    "month": format(new Date(addDays(new Date(), 25)), 'MMM').toString(),
    "day": Number(format(new Date(addDays(new Date(), 25)), 'd')),
  },
]
const meta: Meta<CalendarComponent> = {
  component: CalendarComponent,
  title: 'Components/Calendar',
  tags: ['autodocs'],
  decorators: [componentWrapperDecorator((story) => `<div class="tw-w-96">${story}</div>`)],
};
export default meta;
type Story = StoryObj<CalendarComponent>;

export const Default: Story = {
  args: {
    showDateDiff: true,
  },
};

export const SingleSelectedDate: Story = {
  argTypes: {
    selectedDate: {
      defaultValue: new Date(Date.now() + days * 24 * 60 * 60 * 1000),
      control: 'date',
    }
  },
  args: {
    selectedDate: new Date(Date.now() + days * 24 * 60 * 60 * 1000)
  },
};

export const GenieAvailabilityCalendar: Story = {
  args: {
    availability: [...availability],
    isAvailabilityCheck: true,
  },
};
