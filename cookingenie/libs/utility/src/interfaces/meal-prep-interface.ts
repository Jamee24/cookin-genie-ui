export interface MealPrep {
  genieId: string
  itemId: string
  itemName: string
  genieName: string
  genieImage: string
  description: string
  bannerImage: string
  thumbnailImage?: string;
  statusId: number
  mealPrepPortionPriceJson: MealPrepPortionPriceJson[]
  rangePortionPriceJson?: [];
  fixedPortionPrice?: [];
  dayCollection: DayCollection[]
  cartItemId?: string|null;
}
export interface DayCollection {
  dayId: number;
  categoryCollection: DayCategoryCollection[];
}
export interface DayCategoryCollection {
  mealPrepCategoryId: number;
  mealPrepCategoryName: string;
  // dishNames: string[];
  dishes: MealPrepDishModel[];
}
export interface MealPrepDishModel {
  id: string;
  name: string;
}
export interface MealPrepPortionPriceJson {
  portion: number;
  price: number;
  ingredients?: any;
  isCartPortion?: boolean;
  isOrderPortion?: boolean;
}

export interface ModifyMealPrep {
  id: string
  orderItemId: string
  itemName: string
  itemId: string
  portionSize: number
  price: number
  description: string
  bannerImage: string
  mealPrepPortionPriceJson: MealPrepPortionPriceJson[]
  dayCollection: DayCollection[]
}

// export interface DayCollection {
//   dayId: number
//   categoryCollection: CategoryCollection[]
// }

// export interface ModifyDayCategoryCollection {
//   mealPrepCategory: number;
//   mealPrepCategoryName: string;
//   dishes: ModifyMealPrepDishes[]
// }
// export interface ModifyMealPrepDishes {
//   id: string
//   name: string
// }
