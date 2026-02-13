
import { Route } from '@angular/router';
import { LayoutComponent } from './components/layout/layout.component';
import { AuthadminGuard, IdentityResolver, SubAdminPermissionGuard } from '@cookingenie/utility';
export const appRoutes: Route[] = [
  // {
  //   path: '',
  //   loadChildren: () => import('./auth/auth.module').then((m) => m.AuthModule),
  // },
  // {
  //   path: '',
  //   loadChildren: () =>
  //     import('./admin/admin.module').then((m) => m.AdminModule),
  // },
  {
    path: '',
    loadComponent: () => import('@cookingenie/auth').then(m => m.AuthComponent),
  },

  {
    path: '',
    component: LayoutComponent,
    resolve: { result: IdentityResolver },
    canActivate: [AuthadminGuard],
    children: [
      {
        path: 'dashboard',
        canActivate: [SubAdminPermissionGuard],
        loadComponent: () => import('@cookingenie/dashboard').then(m => m.DashboardComponent),
      },
      {
        path: 'genie',
        canActivate: [SubAdminPermissionGuard],
        loadChildren: () =>
          import('@cookingenie/genie').then(
            (m) => m.GenieModule
          ),
      },
      {
        path: 'gift-certificate',
        canActivate: [SubAdminPermissionGuard],
        loadChildren: () =>
          import('@cookingenie/gift').then(
            (m) => m.GiftModule
          ),
      },
      {
        path: '',
        loadChildren: () =>
          import('./admin-module/admin-module.module').then(
            (m) => m.AdminModuleModule
          ),
      },
    ],
  },
  { path: '**', redirectTo: '', pathMatch: 'full' },
];

// @NgModule({
//   imports: [RouterModule.forRoot(routes, {})],
//   exports: [RouterModule],
// })
// export const AppRouningDeclarations {}
