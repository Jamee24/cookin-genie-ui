export interface Search {
  location: SearchLocation;
  date: SearchDate;
  time?: string;
  portion: number;
}

export interface SearchLocation {
  zipCode: string;
  formattedAddress: string;
  latitude: number | null;
  longitude: number | null;
}

export interface SearchDate {
  startDate?: string;
  endDate?: string;
  preferredDate: string;
  deviation: number;
}
