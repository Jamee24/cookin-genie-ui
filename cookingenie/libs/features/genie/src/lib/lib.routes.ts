import { Route } from '@angular/router';
import { GenieShellComponent } from './genie-shell.component';
import { ChefDetailComponent } from './chef-detail/chef-detail.component';
import { ReviewListComponent } from './review-list/review-list.component';
import { DishListComponent } from './dish-list/dish-list.component';
import { ChefSpecialListComponent } from './chef-special-list/chef-special-list.component';
import { ChefSpecialsComponent } from './chef-specials/chef-specials.component';
import { MealPrepListComponent } from './meal-prep-list/meal-prep-list.component';

export const genieRoutes: Route[] = [
  {
    path: '', component: GenieShellComponent, children: [
      {
        path: '',
        pathMatch: 'full',
        redirectTo: '/genie/:genieName',
      }, {
        path: 'genie/:genieName',
        component: ChefDetailComponent,
        data: { isMenu: false },
      },
      {
        path: 'genie/:genieName/:chefId',
        component: ChefDetailComponent,
        data: { isMenu: false },
      },
      {
        path: 'genie/:genieName/:chefId/combo/:comboId/:portion/:price',
        component: ChefDetailComponent,
        data: { isMenu: false },
      },
      {
        path: 'chef-special/:comboId',
        component: ChefSpecialsComponent,
        data: { isMenu: false },
      }
      // {
      //   path: ':genieName/:chefId/chef-special/:comboId',
      //   component: ChefSpecialsComponent,
      //   data: { isMenu: false },
      // }
    ]
  }
];

export const genieRoutesDeclarations = [
  GenieShellComponent,
  ChefDetailComponent,
  ReviewListComponent,
  DishListComponent,
  ChefSpecialListComponent,
  ChefSpecialsComponent,
  MealPrepListComponent,
];
