import { Route } from '@angular/router';
import { UserDietaryComponent } from './user-dietary/user-dietary.component';
import { FoodPreferenceComponent } from './food-preference/food-preference.component';

export const userDietaryRoutes: Route[] = [
  { path: '', component: UserDietaryComponent, data: { hasHideSearch: true, title: 'Customize Your Food Preferences - CookingGenie', metaDescription: 'Personalize your CookingGenie experience by setting your food preferences. Choose your favorite cuisines, dietary needs, and more for tailored meal options!' } },
];

export const userDietaryRoutesDeclarations = [
  UserDietaryComponent,
  FoodPreferenceComponent,
]
