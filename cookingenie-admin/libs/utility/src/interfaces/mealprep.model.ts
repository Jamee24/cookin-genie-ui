export enum MEAL_PREP_CATEGORY {
  Breakfast = 1,
  Lunch = 2,
  Snack = 3,
  Dinner = 4,
}
export const MEAL_PREP_CATEGORY_LABEL = new Map<number, string>([
  [MEAL_PREP_CATEGORY.Breakfast, 'Breakfast'],
  [MEAL_PREP_CATEGORY.Lunch, 'Lunch'],
  [MEAL_PREP_CATEGORY.Snack, 'Snack'],
  [MEAL_PREP_CATEGORY.Dinner, 'Dinner'],
]);

export enum MEAL_PREP_DAYS {
  Day1 = 1,
  Day2 = 2,
  Day3 = 3,
  Day4 = 4,
  Day5 = 5,
  Day6 = 6,
  Day7 = 7,
}

export enum MEAL_PREP_STATUS {
  Draft = 1,
  Pending = 2,
  Approved = 3,
  Online = 4,
  Offline = 5,
  InReview = 6,
}

export interface IMealPrep {
  // genieId: string;
  // mealprepId: string;
  // mealprepName: string;
  // mealprepDescription: string;
  // mealprepImage: string;
  // mealprepPrice: number;
  // mealPrepType: number;
  // statusId?: number;
  // draftSave: boolean;
  // isDraft: boolean;
  // fileModel: null;
  // maxPortionSize: number;
  // portionSize: number;
  // price: number;
  // dayCollection: MealPrepDayCollection[];
  // mealPrepPriceRangeJson: MealPrepPriceRangeJson[];
  genieId: null | string;
  id: string;
  name: string;
  description: string;
  bannerId?: number;
  thumbnailImagePath?: string;
  thumbnailImageId?: string;
  filePath: string;
  portionSize: number;
  maxPortionSize: number;
  price: number;
  statusId: number;
  draftSave?: boolean;
  isDraft?: boolean;
  mealPrepType?: number;
  fileModel?: IFileModel | null;
  thumbnailFileModel?: IFileModel | null;
  rangePortionPriceJson?: null | IMealPrepRangePortionPriceJson[];
  fixedPortionPrice?: null | IMealPrepRangePortionPriceJson[];
  dayCollection?: IDayCollection[];
}

export interface IFileModel {
  id: number;
  name: string;
  displayName: string;
  folder: any;
  fileType: number;
  contentType: string;
  size: number;
  isTemporaryLocated: boolean;
  extension: string;
  viewPath: any;
}

export interface IDayCollection {
  dayId: number | string;
  categoryCollection: ICategoryCollection[];
}

export interface ICategoryCollection {
  mealPrepCategoryId: number | string;
  dishIds: string[];
}

export interface IMealPrepRangePortionPriceJson {
  isCartPortion?: boolean;
  isInvalid?: boolean;
  isOverlap?: boolean;
  portion: null | number;
  maxPortion: null | number;
  minPortion: null | number;
  price: null | number;
}

export interface IMealPrepCategoriesCollection {
  mealPrepCategoryId: string | number;
  mealPrepCategoryName: string;
  dishes: IMealPrepDishes[];
}

export interface IPortionCollection {
  text: number;
  value: number;
}

export interface IMealPrepDishes {
  id: string;
  name: string;
  description: string;
  ingredients: string;
  isSelected?: boolean;
}

export interface IMealPrepDayCollection {
  dayId: number;
  categoryCollection: IMealPrepCategoriesCollection[];
}
