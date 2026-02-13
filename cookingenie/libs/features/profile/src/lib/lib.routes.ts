import { Route } from '@angular/router';
import { MyProfileComponent } from './my-profile/my-profile.component';

export const profileRoutes: Route[] = [
  { path: '', component: MyProfileComponent, data: { hasHideSearch: true, title: 'Manage Your Profile - CookingGenie', metaDescription: 'Easily update your personal information, preferences, and account settings. Access your CookingGenie profile and manage everything in one place!' } },
];

export const profileRoutingDeclarations = [
  MyProfileComponent
];
