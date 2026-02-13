export interface IKitchenAccessoriesInfo {
  kitchenInformationId: string;
  name: string;
  alias: string;
  questionType: number;
  options: IKitchenAccessoriesOptions[];
  value?: string;
}

export interface IKitchenAccessoriesOptions {
  id: number;
  value: string;
  isSelected?: boolean;
  otherDescription?: string;
}

export interface KitchenEquipment {
  name: string;
  isSelected: boolean;
  otherDescription?: string;
}
