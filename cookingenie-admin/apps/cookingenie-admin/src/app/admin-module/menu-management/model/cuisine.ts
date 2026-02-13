export interface ICuisineModel {
  name: string;
  cuisineId: string;
  fileId: any;
  fileModel: null;
  filePath: null;
  actualPath: null;
}

export interface IFilterModel {
  page?: number;
  name?: string;
  perPage?: number;
}

export interface ICategoryModel {
  name: string;
  categoryId: string;
  sequenceNo?: number;
}

export interface IDietaryModel {
  name: string;
  id: string;
  sequenceNo?: number;
}
