export interface Address {
  latitude?: number;
  longitude?: number;
  userId?: string;
  addressId: string;
  addressLine1?: string;
  addressLine2?: string;
  addressType: string;
  addressTypeId: number;
  specialInstruction?: string;
  isDefault?: boolean;
  cityId?: number;
  zipId?: number;
  stateId?: number;
  countryId?: number;
  city?: string;
  countryName?: string;
  state?: string;
  zipCode?: string;
  countryShortCode?: string;
  stateCode?: string;
  kitchenImage?: KitchenImages[];
  kitchenAccessories?: string;
  kitchenAccessoryList?: string[];
}

export interface KitchenEquipment {
  name: string;
  isSelected: boolean;
  otherDescription?: string;
}

export interface KitchenImages {
  kitchenImageId?: string;
  filePath?: string;
  srcFilePath?: null;
  addressId?: string;
  isUploading?: boolean
  progress?: number;
  name?: string;
}

export interface INewAddress {
  addressId?: string,
  addressLine1?: string,
  addressLine2?: string,
  stateId?: string,
  cityId?: string,
  addressType?: string,
  zipId?: string,
  countryId?: string,
  isDefault?: string,
  stateName?: string,
  stateShortName?: string,
  cityName?: string,
  zipCode?: string,
  specialInstruction?: string,
  latitude?: string,
  longitude?: string
}



export interface GoogleSearchModel {
  formattedAddress: string;
  addressLine1: string;
  addressLine2: string;
  zipCode: string;
  country?: string;
  state: string;
  stateShortName: string;
  city: string;
  lat?: string;
  long?: string;
}


export const getFormattedAddress = (address: Address) => {
  return `
    ${address.addressLine1} ${address.addressLine2}, ${address.city},
    ${address.state} - ${address.zipCode}
  `;
};


export interface IKitchenAccessoriesInfo {
  kitchenInformationId: string
  name: string
  options: IKitchenAccessoriesOptions[];
  alias: string;
  questionType: number;
  value?: string;
}

export interface IKitchenAccessoriesOptions {
  id: number;
  value: string;
  isSelected?: boolean;
  otherDescription?: string;
}


// export interface IAddressKitchenInfo {
//   questionName: string,
//   optionValues: string,
//   questionId: string,
//   options: IKitchenAccessoriesOptions[]
// }
