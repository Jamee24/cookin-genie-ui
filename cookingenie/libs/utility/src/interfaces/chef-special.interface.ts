import { PricePersonInfo } from './cart.interface';

export interface ChefSpecialDetail {
  selectedPortion: number; // TBD
  additionalCost: number; // TBD
  isUpdateMode: false; // TBD
  comboId: string;
  bannerImagePath: string;
  comboName: string;
  comboDescription: string;
  comboType: number; // TBD
  portionSize: number;
  price: number;
  minimumPortionSize: 2;
  portionPriceJson: PricePersonInfo[];
  comboViewCategoriesDto: ComboCategory[];
  genieId: string;
  genieName: string;
  genieImagePath: string;
  cartItemId?: string;
  estimatedSaving: number; // TBD
  city: string;
  state: string;
  rating: number | string;
  nextAvailability: string;
  minimumOrderValue: number | string;
  cuisines: string[];
}

export interface ComboCategory {
  isPerPerson: number; // tbd
  sequenceNo: number; // tbd
  categoryId: string;
  comboCateogryId: string;
  categoryName: string;
  noOfItemAllowed: number;
  courseName: string;
  courseRelativeOrder: number;
  price: number;
  comboViewDishesDto: ComboDish[];

  // For UI State management
  selectedCount: number;
  selectedItems: any[];
}

export interface ComboDish {
  isExtraCost: boolean;
  dishId: string;
  dishName: string;
  sequenceNo: number;
  dishImage: string;
  description: string;
  price: number;
  tagName: string;
  isAlreadyInCart: boolean;
  instruction: string;
  tempInstruction: string;
  isAdditionalDish: boolean;
  comboCategoryId: string;
  isDisabled: boolean;
  dishIngredients: string;
  isAlreadyInOrder: boolean;
  isEditInstruction?: boolean;
}

export interface CustomizeSpecialEvent {
  type: 'add' | 'update' | 'update_portion' | 'update_instruction';
  comboId: string;
  portion?: number;
  price?: number;
  instruction?: string;
}

export interface ChefSpecial {
  id: string;
  genieId: string;
  comboId: string;
  comboName: string;
  genieName: string;
  imagePath: string;
  genieImagePath: string;
  comboPriceJson: PricePersonInfo[];
  genieRating: string;
  totalCount: string;

  name?: string;
  description?: string;
  bannerImage?: string;
  thumbnailImage?: string;
  isActive?: boolean;
  statusId?: number;
  comboPortionPriceJson?: string;
  isCartPortion: boolean;
  isOrderPortion: boolean;
  cartDetailId?: string | null;
}

export interface UpdatedChefSpecial {
  itemId: string;
  price: number;
  portion: number;
  orderItemId?: string;
  comboItems: ComboDishItem[];
  comboCategoryCollection?: IComboCategoryCollection[];
}

export interface ComboDishItem {
  dishId: string;
  id: string;
  dishName: string;
  comboCategoryId: string;
  dishCategoryName: string;
  instruction: string;
  isExtraDish: boolean;
  price: number;
}


export interface ComboCategoryColection {
  categoryId: string;
  categoryName: string;
  dishCount: number;
  comboId: string;
  courseName: string;
}


export interface IComboCategoryCollection {
  comboId?: string
  categoryId?: string
  categoryName?: string
  comboCategoryId?: string
  collection: IComboCategoryCollectionDishCollection[]
}

export interface IComboCategoryCollectionDishCollection {
  id?: string
  dishId?: string
  dishName?: string
  dishImagePath?: string
  dishCategoryName?: string
  comboCategoryId?: string
  portionSize?: number
  price?: number
  isExtraDish?: boolean
  instruction?: string
}


export interface CustomizeComboSetPortion {
  comboId: string;
  portion: number;
  price?: number;
}
