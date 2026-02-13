import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { CouponsComponent } from './components/coupons/coupons.component';
import { AddCouponComponent } from './components/add-coupon/add-coupon.component';

const routes: Routes = [
  {
    path: '',
    component: CouponsComponent,
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
  declarations: [],
})
export class CouponManagementRoutingModule {}

export const CouponManagementRoutingDeclarations = [
  CouponsComponent,
  AddCouponComponent,
];
