import type { Meta, StoryObj } from '@storybook/angular';
import { OtpInputComponent } from './otp-input.component';

const meta: Meta<OtpInputComponent> = {
  component: OtpInputComponent,
  title: 'Components/Otp Input',
  tags: ['autodocs'],
  argTypes: {
    length: {
      name: 'Otp Length',
      description: 'The number of otp input boxes. Default: 4',
      defaultValue: 4,
      control: { type: 'number', min: 4, max: 6, step: 1}
    },
    value: {
      name: 'Value',
      description: 'The OTP value'
    },
    isOtpInvalid: {
      name: 'Is Otp Invalid',
      defaultValue: false,
      description: 'Handles the invalid otp state',
      control: { type: 'boolean' }
    },
    valueChange: {
      name: 'Value Changes',
      action: 'otpValueChange'
    }
  }
};
export default meta;
type Story = StoryObj<OtpInputComponent>;

export const Pristine: Story = {
  args: {
    length: 4,
    value: '',
    isOtpInvalid: false
  },
};

export const PartiallyFilled: Story = {
  args: {
    ...Pristine.args,
    value: '12',
  },
};

export const Filled: Story = {
  args: {
    ...Pristine.args,
    value: '1234',
  },
};

export const InvalidOtp: Story = {
  args: {
    ...Filled.args,
    isOtpInvalid: true,
  },
};
