import { moduleMetadata, type Meta, type StoryObj } from '@storybook/angular';
import { AddressKitchenCardComponent } from './address-kitchen-card.component';

import { within } from '@storybook/testing-library';
import { expect } from '@storybook/jest';
import { IconsComponent } from '@cookingenie/icons';
import { ButtonModule } from '@cookingenie/button';

const data = {
  "latitude": 28.604634,
  "longitude": 77.389777,
  "userId": "31b6a242-ed51-4e58-97aa-b2d52c01660a",
  "addressId": "845f19f1-f6b6-4d2c-bef4-af453fddee24",
  "addressLine1": "Cleverland Testing address",
  "addressLine2": "Hello Address line 2",
  "addressType": "Office",
  "addressTypeId": 5,
  "specialInstruction": "Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin literature from 45 BC, making it over 2000 years old. Richard McClintock, a Latin professor at Hampden-Sydney College in Virginia, looked up one of the more obscure Latin words, consectetur, from a Lorem Ipsum passage, and going through the cites of the word in classical literature, discovered the undoubtable source. Lorem Ipsum comes from sections 1.10.32 and 1.10.33 of \"de Finibus Bonorum et Malorum\" (The Extremes of Good and Evil) by Cicero, written in 45 BC. This book is a treatise",
  "isDefault": false,
  "cityId": 20261,
  "zipId": 565,
  "stateId": 41,
  "countryId": 1,
  "city": "Cleveland",
  "countryName": "USA",
  "state": "Ohio",
  "zipCode": "44113",
  "countryShortCode": "USA",
  "stateCode": "OH",
  "kitchenImage": [
      {
          "kitchenImageId": "916541cb-5ab7-4efd-8353-b61e7042a8be",
          "filePath": "https://minio-la.taazaa.cloud/cookingenie-dev-pub/CustomerKitchenImage/51f164a3-68d4-4b47-b187-2c3d32bae991.jpg",
          "srcFilePath": null,
          "addressId": "845f19f1-f6b6-4d2c-bef4-af453fddee24"
      },
      {
          "kitchenImageId": "d4e4c799-8bce-4443-9f9d-8e261a332356",
          "filePath": "https://minio-la.taazaa.cloud/cookingenie-dev-pub/CustomerKitchenImage/70e8e76c-062e-4f53-9c2b-3366c9ed2a3f.jpg",
          "srcFilePath": null,
          "addressId": "845f19f1-f6b6-4d2c-bef4-af453fddee24"
      },
      {
          "kitchenImageId": "5fa8c862-9d79-4c03-8e02-f674ce453d41",
          "filePath": "https://minio-la.taazaa.cloud/cookingenie-dev-pub/CustomerKitchenImage/f0ecdb4f-8f7b-42f6-9ec0-2a9d9d83c9d2.jpg",
          "srcFilePath": null,
          "addressId": "845f19f1-f6b6-4d2c-bef4-af453fddee24"
      },
      {
          "kitchenImageId": "32132dea-7fbc-4a59-8735-0d2583310cfd",
          "filePath": "https://minio-la.taazaa.cloud/cookingenie-dev-pub/CustomerKitchenImage/8a34e13a-2e86-4c84-8f8b-964425da19ae.jpg",
          "srcFilePath": null,
          "addressId": "845f19f1-f6b6-4d2c-bef4-af453fddee24"
      },
      {
          "kitchenImageId": "0487cb11-5861-480a-84b7-79a016b8cc00",
          "filePath": "https://minio-la.taazaa.cloud/cookingenie-dev-pub/CustomerKitchenImage/3efdbde1-87a5-4744-9505-9a0f124ea062.jpg",
          "srcFilePath": null,
          "addressId": "845f19f1-f6b6-4d2c-bef4-af453fddee24"
      }
  ],
  "kitchenAccessories": "Microwave , cooker,  baker , pan , Microwave cooker baker pan , Microwave , cooker,  baker , pan "
}

const meta: Meta<AddressKitchenCardComponent> = {
  component: AddressKitchenCardComponent,
  title: 'Cards/Address & Kitchen Card',
  tags: ['autodocs'],
  decorators: [
    moduleMetadata({
      imports: [
        IconsComponent,
        ButtonModule,
      ]
    })
  ],
};
export default meta;
type Story = StoryObj<AddressKitchenCardComponent>;

export const Primary: Story = {
  args: {
    data: data,
    iconName: 'home-filled',
  },
};
