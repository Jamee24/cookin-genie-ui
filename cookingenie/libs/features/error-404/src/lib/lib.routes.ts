import { Route } from '@angular/router';
import { Page404Component } from './page-404/page-404.component';

export const error404Routes: Route[] = [
  {
    path: '', pathMatch: 'full', component: Page404Component, children: [
      {
        path: '',
        loadChildren: () =>
          import('@cookingenie/explore').then((m) => m.ExploreModule),
      },
    ]
  }
];
