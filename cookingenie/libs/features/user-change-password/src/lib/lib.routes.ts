import { Route } from '@angular/router';
import { ChangePasswordComponent } from './change-password/change-password.component';

export const userChangePasswordRoutes: Route[] = [
  { path: '', component: ChangePasswordComponent, data: {hasHideSearch: true, title: 'Change Password | CookinGenie', metaDescription: ''} }
];

export const userChangePasswordRoutesDeclarations = [
  ChangePasswordComponent
]
