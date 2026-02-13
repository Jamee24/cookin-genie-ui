import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { AllOrdersComponent } from './all-orders/all-orders.component';
import { NewGenieListComponent } from './new-genie-list/new-genie-list.component';
import { EnquiryComponent } from './enquiry/enquiry.component';
import { AllCartsComponent } from './all-carts/all-carts.component';
import { MenuListComponent } from './menu-list/menu-list.component';
import { ManageSchedulerComponent } from './manage-scheduler/manage-scheduler.component';
import { ManageHomePageMenulistComponent } from './manage-homepage-menulist/manage-homepage-menulist.component';
import { CustomersComponent } from './customers/customers.component';
import { CustomerProfileComponent } from './customer-profile/customer-profile.component';
import { ExitSurveyComponent } from './exit-survey/exit-survey.component';
import { Page401Component } from './component/page401/page401.component';

import { CustomNotificationComponent } from './custom-notification/custom-notification.component';
import { SubAdminPermissionGuard } from '@cookingenie/utility';
import { CreateCustomerOrderComponent } from './create-customer-order/create-customer-order.component';
import { CustomSmsComponent } from './custom-sms/custom-sms.component';
import { GenieAvailabilityComponent } from './genie-availability/genie-availability.component';

const routes: Routes = [
  {
    path: 'notification',
    component: CustomNotificationComponent,
    canActivate: [SubAdminPermissionGuard],
  },
  {
    path: 'customer',
    component: CustomersComponent,
    canActivate: [SubAdminPermissionGuard],
  },
  {
    path: 'customsms',
    component: CustomSmsComponent,
    canActivate: [SubAdminPermissionGuard],
  },
  {
    path: 'orders',
    component: AllOrdersComponent,
    canActivate: [SubAdminPermissionGuard],
  },
  {
    path: 'orders/:orderNo',
    component: AllOrdersComponent,
    canActivate: [SubAdminPermissionGuard],
  },
  {
    path: 'create/order',
    component: CreateCustomerOrderComponent,
    canActivate: [SubAdminPermissionGuard],
  },
  {
    path: 'enquiry',
    component: EnquiryComponent,
    canActivate: [SubAdminPermissionGuard],
  },
  {
    path: 'cart',
    component: AllCartsComponent,
    canActivate: [SubAdminPermissionGuard],
  },
  {
    path: 'menuItem',
    component: MenuListComponent,
    canActivate: [SubAdminPermissionGuard],
  },
  {
    path: 'genie-list',
    component: NewGenieListComponent,
    canActivate: [SubAdminPermissionGuard],
  },
  {
    path: 'genie-availability',
    component: GenieAvailabilityComponent,
    canActivate: [SubAdminPermissionGuard],
  },
  { path: 'Customerprofile/:id', component: CustomerProfileComponent },
  // {
  //   path: 'giftCertificate',
  //   component: GiftCertificateComponent,
  //   canActivate: [SubAdminPermissionGuard],
  // },
  {
    path: 'manageSchedular',
    component: ManageSchedulerComponent,
    canActivate: [SubAdminPermissionGuard],
  },
  {
    path: 'survey',
    component: ExitSurveyComponent,
    canActivate: [SubAdminPermissionGuard],
  },
  {
    path: 'manageHomePageMenuList',
    component: ManageHomePageMenulistComponent,
    canActivate: [SubAdminPermissionGuard],
  },
  { path: 'unauthorize', component: Page401Component },
  // {
  //   path: 'gift-certificate',
  //   canActivate: [SubAdminPermissionGuard],
  //   loadChildren: () =>
  //     import('./gift-management/gift-management.module').then(
  //       (m) => m.GiftManagementModule
  //     ),
  // },
  {
    path: 'payments',
    canActivate: [SubAdminPermissionGuard],
    loadChildren: () =>
      import('./payments/payments.module').then((m) => m.PaymentsModule),
  },
  {
    path: 'pay-tip',
    canActivate: [SubAdminPermissionGuard],
    loadChildren: () =>
      import('./tip-disbursement/tip-disbursement.module').then(
        (m) => m.TipDisbursementModule
      ),
  },
  {
    path: 'coupons',
    canActivate: [SubAdminPermissionGuard],
    loadChildren: () =>
      import('./coupon-management/coupon-management.module').then(
        (m) => m.CouponManagementModule
      ),
  },
  {
    path: 'tags',
    canActivate: [SubAdminPermissionGuard],
    loadChildren: () =>
      import('./tag-management/tag-management.module').then(
        (m) => m.TagManagementModule
      ),
  },
  {
    path: 'requested-dishes',
    canActivate: [SubAdminPermissionGuard],
    loadChildren: () =>
      import('./requested-dishes/requested-dishes.module').then(
        (m) => m.RequestedDishesModule
      ),
  },
  {
    path: 'menu-management',
    canActivate: [SubAdminPermissionGuard],
    loadChildren: () =>
      import('./menu-management/menu-management.module').then(
        (m) => m.MenuManagementModule
      ),
  },
  {
    path: 'subadmin',
    canActivate: [SubAdminPermissionGuard],
    loadChildren: () =>
      import('./sub-admin-management/sub-admin-management.module').then(
        (m) => m.SubAdminManagementModule
      ),
  },
  {
    path: 'referral',
    canActivate: [SubAdminPermissionGuard],
    loadChildren: () =>
      import('./referral/referral.module').then((m) => m.ReferralModule),
  },
  {
    path: 'manageCGCommission',
    canActivate: [SubAdminPermissionGuard],
    loadChildren: () =>
      import('./manage-cgcommission/manage-cgcommission.module').then(
        (m) => m.ManageCGCommissionModule
      ),
  },
  {
    path: 'tipforgenie',
    canActivate: [SubAdminPermissionGuard],
    loadChildren: () =>
      import('./tip-for-genie/tip-for-genie.module').then(
        (m) => m.TipForGenieModule
      ),
  },
  {
    path: 'tip-of-the-day',
    canActivate: [SubAdminPermissionGuard],
    loadChildren: () =>
      import('./tip-of-the-day/tip-of-the-day.module').then(
        (m) => m.TipOfTheDayModule
      ),
  },
  {
    path: 'combo',
    canActivate: [SubAdminPermissionGuard],
    loadChildren: () =>
      import('./combos/combos.module').then((m) => m.CombosModule),
  },
  {
    path: 'meal-prep',
    canActivate: [SubAdminPermissionGuard],
    loadChildren: () =>
      import('../feature/meal-prep/meal-prep.module').then(
        (m) => m.MealPrepModule
      ),
  },
  // {
  //   path: 'genie1',
  //   canActivate: [SubAdminPermissionGuard],
  //   loadChildren: () =>
  //     import('./genie-management/genie-management.module').then(
  //       (m) => m.GenieManagementModule
  //     ),
  // },
  {
    path: 'service-style',
    canActivate: [SubAdminPermissionGuard],
    loadChildren: () =>
      import('./service-style/servive-style.module').then(
        (m) => m.ServiveStyleModule
      ),
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class AdminModuleRoutingModule {}

export const AdminModuleRoutingDeclarations = [
  CustomersComponent,
  AllOrdersComponent,
  EnquiryComponent,
  AllCartsComponent,
  MenuListComponent,
  NewGenieListComponent,
  CustomerProfileComponent,
  ManageSchedulerComponent,
  ExitSurveyComponent,
  ManageHomePageMenulistComponent,
  Page401Component,
  CustomNotificationComponent,
  CustomSmsComponent,
];
