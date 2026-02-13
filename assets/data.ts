export interface Filter {
  id: string;
  name: string;
  category?: string;
  isSelected: boolean;
  imagePath?: string | null;
  count?: number;
  totalSelected?: number;
  totalRecord?: number;
}

export type FilterCategoryType = "checkbox" | "date";

export interface FilterCategory {
  id?: string;
  name: string;
  show: boolean;
  displayType: FilterCategoryType;
  order?: number;
  options?: Filter[];
}

export interface FilterLevel {
  level: number;
  filter: string;
}

export interface FilterConfig {
  categories: FilterCategory[];
  filterLevel: FilterLevel[];
}

const sampleConfig: FilterConfig = {
  categories: [
    {
      id: "availableDates",
      name: "Chef Availability",
      show: false,
      displayType: "date",
      order: 0,
      options: [],
    },
    {
      id: "category",
      name: "Categories",
      show: true,
      displayType: "checkbox",
      order: 2,
      options: [
        {
          id: "f62cb8ad-9690-11eb-bc89-0242ac120006",
          name: "Package",
          imagePath: null,
          category: "category",
          isSelected: false,
          count: 6,
          totalSelected: 0,
          totalRecord: 0,
        },
        {
          id: "2918b82b-6013-4fed-947b-34db09ff8b9b",
          name: "Brunch",
          imagePath: null,
          category: "category",
          isSelected: false,
          count: 4,
          totalSelected: 0,
          totalRecord: 0,
        },
      ],
    },
    {
      id: "cuisine",
      name: "Cuisines",
      show: false,
      displayType: "checkbox",
      order: 1,
      options: [
        {
          id: "f62cb8ad-9690-11eb-bc89-0242ac120006",
          name: "American",
          imagePath: null,
          category: "cuisine",
          isSelected: false,
          count: 6,
          totalSelected: 0,
          totalRecord: 0,
        },
        {
          id: "2918b82b-6013-4fed-947b-34db09ff8b9b",
          name: "BBQ",
          imagePath: null,
          category: "cuisine",
          isSelected: false,
          count: 4,
          totalSelected: 0,
          totalRecord: 0,
        },
      ],
    },
    {
      id: "tag",
      name: "Food Tags",
      show: false,
      displayType: "checkbox",
      order: 3,
      options: [
        {
            id: "f62cb8ad-9690-11eb-bc89-0242ac120006",
            name: "Dairy Free",
            imagePath: null,
            category: "tag",
            isSelected: false,
            count: 6,
            totalSelected: 0,
            totalRecord: 0,
          },
          {
            id: "2918b82b-6013-4fed-947b-34db09ff8b9b",
            name: "Gluten Free",
            imagePath: null,
            category: "tag",
            isSelected: false,
            count: 4,
            totalSelected: 0,
            totalRecord: 0,
          },
      ],
    },
    {
      id: "serviceStyle",
      name: "Service Style",
      show: false,
      displayType: "checkbox",
      order: 4,
      options: [
        {
            id: "f62cb8ad-9690-11eb-bc89-0242ac120006",
            name: "Family Style",
            imagePath: null,
            category: "serviceStyle",
            isSelected: false,
            count: 6,
            totalSelected: 0,
            totalRecord: 0,
          },
          {
            id: "2918b82b-6013-4fed-947b-34db09ff8b9b",
            name: "Plating",
            imagePath: null,
            category: "serviceStyle",
            isSelected: false,
            count: 4,
            totalSelected: 0,
            totalRecord: 0,
          },
          {
            id: "2918b82b-6013-4fed-947b-34db09ff8b9b",
            name: "Full Service",
            imagePath: null,
            category: "serviceStyle",
            isSelected: false,
            count: 4,
            totalSelected: 0,
            totalRecord: 0,
          },
      ]
    },
  ],
  filterLevel: [
    { level: 1, filter: 'Cuisine'}
  ],
};
