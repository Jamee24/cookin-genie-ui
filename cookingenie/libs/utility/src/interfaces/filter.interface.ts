import { CalendarAvailability } from "./calendar.type";

export interface FiltersState {
  selectedFilters: SelectedFilters;
  filters: FilterCategory[];
  loaded: boolean; // has the Filters list been loaded
  error?: string | null; // last known error (if any)
}

export interface SelectedFilters {
  [key: string]: any;
  zipCode: string;
  zipCodes: string[];
  tagId: string[];
  genieId: string[];
  cuisineId: string[];
  categoryId: string[];
  serviceId: string[];
  userId?: string;
  selectedDate: any;
  fromPage: FilterCaller;
  portion: number | null;
  cartkey?: string;
}

export interface FilterCategory {
  id: string;
  name: string;
  show: boolean;
  displayType: FilterCategoryType;
  order?: number;
  options?: Filter[]; // For checkbox
  dateOptions?: CalendarAvailability[]; // For calendar
}

export interface Filter {
  id: string;
  name: string;
  category?: string;
  isSelected: boolean;
  count?: number;
  sequence?: number;
}

export type FilterCategoryType = 'checkbox' | 'date';

export enum FilterCaller {
  EXPLORE_CHEF,
  EXPLORE_MENU,
  CHEF_DETAIL,
  HOME_PAGE,
}

export type FilterLayoutStyle = 'default' | 'card' | 'dropdown';


export interface FavouriteChefFilters {
  categoryId: string[],
  cuisineId: string[],
  genieId: string[],
  tagId: string[],
  serviceId: string[],
  fromPage: FilterCaller,
  selectedDate: any,
  portion: number | null,
  zipCode: string,
  userId: string
}
