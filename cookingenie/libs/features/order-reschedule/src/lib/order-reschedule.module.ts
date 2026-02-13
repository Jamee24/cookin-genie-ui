import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { orderRescheduleRoutes, orderRescheduleRoutesDeclarations } from './lib.routes';
import { ManageAddressComponent } from '@cookingenie/manage-address';
import { IconsComponent } from '@cookingenie/icons';
import { CalendarComponent } from '@cookingenie/calendar';
import { ButtonModule } from '@cookingenie/button';
import { ToggleTagComponent } from '@cookingenie/tag';
import { SkeletonLoaderComponent } from '@cookingenie/skeleton-loader';
import { OrderSummaryComponent } from '@cookingenie/card';

const ImportModules = [
  ManageAddressComponent,
  IconsComponent,
  ButtonModule,
  CalendarComponent,
  ToggleTagComponent,
  SkeletonLoaderComponent,
  OrderSummaryComponent,
]

@NgModule({
  imports: [
    CommonModule,
    ImportModules,
    RouterModule.forChild(orderRescheduleRoutes),
  ],
  declarations: [orderRescheduleRoutesDeclarations],
  exports: [],
})
export class OrderRescheduleModule { }
