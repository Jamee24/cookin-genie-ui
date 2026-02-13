import type { Meta, StoryObj } from '@storybook/angular';
import { BillingCardComponent } from './billing-card.component';

import { within } from '@storybook/testing-library';
import { expect } from '@storybook/jest';
import { BillingCard } from '@cookingenie/utility';

const meta: Meta<BillingCardComponent> = {
  component: BillingCardComponent,
  title: 'Cards/Billing Card',
};
export default meta;
type Story = StoryObj<BillingCardComponent>;

export const Primary: Story = {
  // argTypes: {
  //   isDisabled:  { control: 'radio', options: [null, 'disabled'], name: 'Selectable' }
  // },
  args: {
    controlValue: {
      "brand": "American Express",
      "customerStripId": "cus_OIv1gcZj2fDKXP",
      "id": "card_1O4ys0FTJIBFooRzpO45HlIA",
      "isDefault": false,
      "creditCardId": "card_1O4ys0FTJIBFooRzpO45HlIA",
      "userId": "00000000-0000-0000-0000-000000000000",
      "cvc": null,
      "expMonth": 5,
      "expYear": 2024,
      "number": "0005",
      "cardName": "American Express"
  } as BillingCard,
    // isDisabled: null,
    // isEditable: false,
  },
};

export const Default: Story = {
  // argTypes: {
  //   isDisabled:  { control: 'radio', options: [null, 'disabled'], name: 'Selectable' }
  // },
  args: {
    controlValue: {
      "brand": "American Express",
      "customerStripId": "cus_OIv1gcZj2fDKXP",
      "id": "card_1O4ys0FTJIBFooRzpO45HlIA",
      "isDefault": false,
      "creditCardId": "card_1O4ys0FTJIBFooRzpO45HlIA",
      "userId": "00000000-0000-0000-0000-000000000000",
      "cvc": null,
      "expMonth": 5,
      "expYear": 2024,
      "number": "0005",
      "cardName": "American Express"
  } as BillingCard,
    isDisabled: 'disabled',
    isEditable: false,
  },
};
