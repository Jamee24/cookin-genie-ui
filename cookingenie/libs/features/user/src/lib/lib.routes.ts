import { Route } from '@angular/router';
import { UserComponent } from './user/user.component';
import { UserNavigationComponent } from './user-navigation/user-navigation.component';
import { UserSettingComponent } from './user-setting/user-setting.component';
import { AuthGuard } from '@cookingenie/utility';

export const userRoutes: Route[] = [
  {
    path: '',
    component: UserComponent,
    data: { hasHideSearch: true },
    canActivate: [AuthGuard],
    children: [
      { path: 'my-orders', redirectTo: '/user/orders', pathMatch: 'prefix' },
      { path: 'my-orders/:id', redirectTo: '/user/orders', pathMatch: 'prefix' },
      { path: 'orders', loadChildren: () => import('@cookingenie/orders').then(m => m.OrdersModule) },
      { path: 'my-profile', loadChildren: () => import('@cookingenie/profile').then(m => m.ProfileModule) },
      { path: 'change-password', loadChildren: () => import('@cookingenie/user-change-password').then(m => m.UserChangePasswordModule) },
      { path: 'billing', loadChildren: () => import('@cookingenie/billing').then(m => m.BillingModule) },
      { path: 'address', loadChildren: () => import('@cookingenie/address').then(m => m.AddressModule) },
      { path: 'food-preference', loadChildren: () => import('@cookingenie/user-dietary').then(m => m.UserDietaryModule) },
      { path: 'feedback', loadChildren: () => import('@cookingenie/user-feedback').then(m => m.UserFeedbackModule) },
      { path: 'referrals', loadChildren: () => import('@cookingenie/user-referral').then(m => m.UserReferralModule) },
      { path: 'setting', component: UserSettingComponent, data: { hasHideSearch: true, hideSettingMenu: true } },
      { path: 'favourite-chef', loadComponent: () => import('@cookingenie/favourite-chefs').then(m => m.FavouriteChefsComponent)},
    ],
  },
];

export const userRoutingDeclarations = [UserComponent, UserNavigationComponent, UserSettingComponent];
