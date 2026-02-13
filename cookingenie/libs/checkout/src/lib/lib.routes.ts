import { Route } from '@angular/router';
import { LandingComponent } from './landing/landing.component';

export const checkoutRoues: Route[] = [
  {
    path: '',
    component: LandingComponent,
    data: {title:'Make Payment | CookinGenie', metaDescription: 'Make Payment', hideHeaderCart: true}
  },
  {
    path: 'thank-you/:orderId',
    loadComponent: () => import(`@cookingenie/thank-you`).then(m => m.ThankYouComponent),
    data: {title: 'Thank you for your order | CookinGenie', metaDescription: 'Thank you for your order', hideHeaderCart: true}
  },
];
