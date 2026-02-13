import { ChefAvailability } from './chef.interface';
import { SelectedFilters } from './filter.interface';
import { PagingModel } from './paging.interface';

export interface ApiResponse<T> {
  data: DataModel<T> | T[] | T;
  message: IMessage | null;
  modelValidation?: ModelValidation;
  statusCode: number;
}

export interface DataModel<T> {
  collection: T[];
  filter: SelectedFilters;
  pagingModel: PagingModel;
  requestAvailablityDto: ChefAvailability[];
  totalRecords: number;
}

export interface ModelValidation {
  isValid: boolean;
  errors: any | null;
}

export interface IMessage {
  message: string;
  messageType: number;
}