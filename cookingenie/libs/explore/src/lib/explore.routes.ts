import { Route } from '@angular/router';
import { ExploreComponent } from './explore/explore.component';
import { ExploreShellComponent } from './shell.component';

export const exploreRoutes: Route[] = [
  {
    path: '',
    component: ExploreShellComponent,
    children: [
      {
        path: '',
        pathMatch: 'full',
        redirectTo: 'chef',
      },
      {
        path: '',
        component: ExploreComponent,
        data: { isMenu: false, title: 'Explore Personal Chefs for Hire - CookingGenie', metaDescription: "Browse CookingGenie's curated list of professional chefs. Hire a trusted, experienced chef to craft personalized, gourmet meals for any occasion!" },
      },
      {
        path: 'chef',
        component: ExploreComponent,
        data: { isMenu: false, title: 'Explore Personal Chefs for Hire - CookingGenie', metaDescription: "Browse CookingGenie's curated list of professional chefs. Hire a trusted, experienced chef to craft personalized, gourmet meals for any occasion!" },
      },
      {
        path: 'menu',
        component: ExploreComponent,
        data: { isMenu: true, title: 'Explore CookinGenie | Choose Your Menu and Your Genie ', metaDescription: 'Explore our list of professional chefs and their authentic menus. Choose from 20+ cuisines and 250+ dishes for that perfect dining experience.' },
      },
      // {
      //   path: ':genieName',
      //   component: ChefDetailComponent,
      //   data: { isMenu: false },
      // },
      // {
      //   path: ':genieName/menu/:menuItem',
      //   redirectTo: ':genieName'
      // },
      // {
      //   path: ':genieName/:chefId',
      //   component: ChefDetailComponent,
      //   data: { isMenu: false },
      // },
      // {
      //   path: ':genieName/:chefId/combo/:comboId/:portion/:price',
      //   component: ChefDetailComponent,
      //   data: { isMenu: false },
      // },
      // {
      //   path: ':genieName/:chefId/chef-special/:comboId',
      //   component: ChefSpecialsComponent,
      //   data: { isMenu: false },
      // }
    ]
  }
];
