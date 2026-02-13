import { IconsComponent } from '@cookingenie/icons';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { orderModifyRoutes, orderModifyRoutesDeclarations } from './lib.routes';
import {
  ChefSpecialCardComponent,
  CustomizeChefSpecialCardComponent,
  DishCardComponent,
  MealPrepCardComponent,
  OrderSummaryComponent,
} from '@cookingenie/card';
import { SkeletonLoaderComponent } from '@cookingenie/skeleton-loader';
import { ButtonModule } from '@cookingenie/button';
import { DrawerComponent } from '@cookingenie/ui/drawer';
import { BillingModule } from '@cookingenie/billing';
import { UiDialogModule } from '@cookingenie/dialog';
import { AvatarComponent } from '@cookingenie/avatar';

const ImportModules = [
  IconsComponent,
  ButtonModule,
  OrderSummaryComponent,
  SkeletonLoaderComponent,
  DishCardComponent,
  DrawerComponent,
  ChefSpecialCardComponent,
  CustomizeChefSpecialCardComponent,
  BillingModule,
  UiDialogModule,
  AvatarComponent,
  MealPrepCardComponent,
];

@NgModule({
  imports: [
    CommonModule,
    ImportModules,
    RouterModule.forChild(orderModifyRoutes),
  ],
  declarations: [orderModifyRoutesDeclarations],
  exports: [],
})
export class OrderModifyModule {}
