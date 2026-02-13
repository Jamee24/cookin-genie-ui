import type { Meta, StoryObj } from '@storybook/angular';
import { MealPrepCardComponent } from './meal-prep-card.component';

const meta: Meta<MealPrepCardComponent> = {
  component: MealPrepCardComponent,
  title: 'Cards/Meal Prep Card',
  tags: ['autodocs'],
  argTypes: {
    name: {
      name: 'Meal Prep Name',
      description: 'Name of Meal Prep'
    },
    description: {
      name: 'Meal Prep Description'
    },
    dishImagePath: {
      name: 'Meal Prep Image'
    },
    isAddedToCart: {
      name: 'Is dish added to cart',
      control: { type: 'boolean' }
    },
    priceOptions: {
      name: 'Meal Prep Price/Person Options',
      control: { type: 'object' }
    },
    mealPrepDishes: {
      name: 'Meal Prep Dishes By Day',
      control: { type: 'object' }
    },
    addToCart: {
      action: 'addToCart',
      name: 'Add Dish to Cart',
      description: 'Action handler for adding dish to cart'
    }
  }
};
export default meta;
type Story = StoryObj<MealPrepCardComponent>;

const priceProtionJson = [
  {
    "portion": 4,
    "price": 220,
    "isCartPortion": false,
    "isOrderPortion": false,
  },
  {
    "portion": 5,
    "price": 275,
    "isCartPortion": false,
    "isOrderPortion": false,
  },
  {
    "portion": 6,
    "price": 330,
    "isCartPortion": false,
    "isOrderPortion": false,
  },
  {
    "portion": 7,
    "price": 385,
    "isCartPortion": false,
    "isOrderPortion": false,
  },
  {
    "portion": 8,
    "price": 440,
    "isCartPortion": false,
    "isOrderPortion": false,
  },
  {
    "portion": 9,
    "price": 495,
    "isCartPortion": false,
    "isOrderPortion": false,
  },
  {
    "portion": 10,
    "price": 550,
    "isCartPortion": false,
    "isOrderPortion": false,
  },
  {
    "portion": 11,
    "price": 605,
    "isCartPortion": false,
    "isOrderPortion": false,
  },
  {
    "portion": 12,
    "price": 660,
    "isCartPortion": false,
    "isOrderPortion": false,
  }
];

const daysDishes = [
  {
    "dayId": 1,
    "categoryCollection": [
      {
        "mealPrepCategoryId": 1,
        "mealPrepCategoryName": "Breakfast",
        "dishes": [
          {
            "id": "14c50c06-6f4e-4dc3-9d1c-4742f9ffcb10",
            "name": "Arugula Salad"
          },
          {
            "id": "adf7ecfb-61a6-47fd-bfc5-f26c19122f48",
            "name": "Asparagus and Pea Risotto"
          }
        ]
      },
      {
        "mealPrepCategoryId": 2,
        "mealPrepCategoryName": "Lunch",
        "dishes": [
          {
            "id": "14c50c06-6f4e-4dc3-9d1c-4742f9ffcb10",
            "name": "Arugula Salad"
          },
          {
            "id": "adf7ecfb-61a6-47fd-bfc5-f26c19122f48",
            "name": "Asparagus and Pea Risotto"
          }
        ]
      },
      {
        "mealPrepCategoryId": 3,
        "mealPrepCategoryName": "Snack",
        "dishes": [
          {
            "id": "14c50c06-6f4e-4dc3-9d1c-4742f9ffcb10",
            "name": "Arugula Salad"
          },
          {
            "id": "adf7ecfb-61a6-47fd-bfc5-f26c19122f48",
            "name": "Asparagus and Pea Risotto"
          }
        ]
      },
      {
        "mealPrepCategoryId": 4,
        "mealPrepCategoryName": "Dinner",
        "dishes": [
          {
            "id": "14c50c06-6f4e-4dc3-9d1c-4742f9ffcb10",
            "name": "Arugula Salad"
          },
          {
            "id": "adf7ecfb-61a6-47fd-bfc5-f26c19122f48",
            "name": "Asparagus and Pea Risotto"
          }
        ]
      }
    ]
  },
  {
    "dayId": 2,
    "categoryCollection": [
      {
        "mealPrepCategoryId": 1,
        "mealPrepCategoryName": "Breakfast",
        "dishes": [
          {
            "id": "14c50c06-6f4e-4dc3-9d1c-4742f9ffcb10",
            "name": "Arugula Salad"
          },
          {
            "id": "adf7ecfb-61a6-47fd-bfc5-f26c19122f48",
            "name": "Asparagus and Pea Risotto"
          }
        ]
      },
      {
        "mealPrepCategoryId": 2,
        "mealPrepCategoryName": "Lunch",
        "dishes": [
          {
            "id": "14c50c06-6f4e-4dc3-9d1c-4742f9ffcb10",
            "name": "Arugula Salad"
          },
          {
            "id": "adf7ecfb-61a6-47fd-bfc5-f26c19122f48",
            "name": "Asparagus and Pea Risotto"
          }
        ]
      },
      {
        "mealPrepCategoryId": 3,
        "mealPrepCategoryName": "Snack",
        "dishes": [
          {
            "id": "14c50c06-6f4e-4dc3-9d1c-4742f9ffcb10",
            "name": "Arugula Salad"
          },
          {
            "id": "adf7ecfb-61a6-47fd-bfc5-f26c19122f48",
            "name": "Asparagus and Pea Risotto"
          }
        ]
      },
      {
        "mealPrepCategoryId": 4,
        "mealPrepCategoryName": "Dinner",
        "dishes": [
          {
            "id": "14c50c06-6f4e-4dc3-9d1c-4742f9ffcb10",
            "name": "Arugula Salad"
          },
          {
            "id": "adf7ecfb-61a6-47fd-bfc5-f26c19122f48",
            "name": "Asparagus and Pea Risotto"
          }
        ]
      }
    ]
  }
];

export const Primary: Story = {
  args: {
    name: '3 Day Meals - Lunch, Snack, and Dinner Week 1',
    description: 'Weekly menu from chef Amanda to have and enjoy with your family over the next 3 days! *Sample Menu: Menu changes based on availability and freshness of ingredients. Based upon a Whole 30/ Mediterranean diet plan. Meal plan is gluten free.',
    dishImagePath: 'https://minio-la.taazaa.cloud/cookingenie-stage-pub/MealPrepImage/bfe752f6-1560-4c10-aed5-408500ad29ed.png',
    isAddedToCart: false,
    priceOptions: priceProtionJson,
    mealPrepDishes: daysDishes,
  },
};
