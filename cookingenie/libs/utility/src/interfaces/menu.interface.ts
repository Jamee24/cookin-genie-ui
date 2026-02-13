import { PricePersonInfo } from './cart.interface';

export interface Menu {
  id: string; // Primary ID
  name: string;
  count: number;
  collection: MenuItem[];
  dishCollection: MenuItem[];
  perCategoryDishCount: number;
  categoryName: string;
  categoryId: string;
  dishAllowed: number;
}

export interface MenuItem {
  cartDetailId?: string | null;
  cartItemId?: string;
  dishId: string;
  dishName: string;
  description: string;
  categoryName: string;
  ingredients: string;
  portionPriceJson: PricePersonInfo[];
  portionPriceList: PricePersonInfo[];
  dishCount: number;
  cartInstruction?: string;
  instruction?: string;
  genieId: string;
  genieName: string;
  nextSchedule: string;
  rating: number;
  genieImagePath: string;
  isOrderPortion: boolean;
  isCartPortion: boolean;
}
