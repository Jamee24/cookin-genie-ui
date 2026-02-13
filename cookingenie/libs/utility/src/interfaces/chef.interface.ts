export interface Chef {
  genieId: string; // Primary ID
  genieName: string;
  genieAliasName?: string;
  genieImagePath?: string;
  srcGenieImagePath?: string;
  rating: number;
  minimumPricePerPerson: number;
  nextAvailability: string;
  reviewCount: number;
  sequenceNo?: number;
  serviceStyleId?: string;
  serviceStyleIdList?: string[];
  chefTag: string;
  cuisine: string[];
  minimumOrderValue: number;
  city: string;
  state: string;
  coverImages: ChefCoverImage[];
  isFav: boolean;
}

export interface ChefAvailability {
  genieCount: number;
  genieId: string;
  nextAvailablity: string;
}

export interface ChefCoverImage {
  coverImage: string,
  fileTypeId: number
}


export interface FavouriteChef {
  genieId: string,
  customerId: string,
}
