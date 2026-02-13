import { Route } from '@angular/router';
import { HomeComponent } from './home.component';

export const homeRoutes: Route[] = [
  { path: '', component: HomeComponent, data: { hasHideSearch: true, pageRoute: 'home', title: 'Hire a Personal Chef for Any Occasion', metaDescription: 'Book a Personal chef experience for any occasion. Get healthy and delicious home-cooked meals. Just place your order and let our genie do everything else - Groceries, Cooking, and Cleaning-up.' } },
  {
    path: 'flyer1', component: HomeComponent,
    data: { hasCheckoutProcess: true, title: 'Hire a Personal Chef for Any Occasion', metaDescription: 'Book a Personal chef experience for any occasion. Get healthy and delicious home-cooked meals. Just place your order and let our genie do everything else - Groceries, Cooking, and Cleaning-up.' }
  },
  {
    path: 'r/:code', component: HomeComponent,
    data: { hasCheckoutProcess: true, title: 'Hire a Personal Chef for Any Occasion', metaDescription: 'Book a Personal chef experience for any occasion. Get healthy and delicious home-cooked meals. Just place your order and let our genie do everything else - Groceries, Cooking, and Cleaning-up.' }
  },
  {
    path: 'c/:coupon', component: HomeComponent,
    data: { hasCheckoutProcess: true, title: 'Hire a Personal Chef for Any Occasion', metaDescription: 'Book a Personal chef experience for any occasion. Get healthy and delicious home-cooked meals. Just place your order and let our genie do everything else - Groceries, Cooking, and Cleaning-up.' }
  },
];
