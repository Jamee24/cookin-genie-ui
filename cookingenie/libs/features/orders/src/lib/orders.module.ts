import { UiDialogModule } from '@cookingenie/dialog';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { IconsComponent } from '@cookingenie/icons';
import { ordersRoutes, ordersRoutingDeclarations } from './lib.routes';
import { ClickOutsideDirective, TooltipDirective } from '@cookingenie/utility';
import { CalendarComponent } from '@cookingenie/calendar';
import { ButtonModule } from '@cookingenie/button';
import { PaginationComponent } from '@cookingenie/pagination';
import { ReactiveFormsModule } from '@angular/forms';
import { SkeletonLoaderComponent } from '@cookingenie/skeleton-loader';
import { OrderDetailCardComponent } from '@cookingenie/card';
import { CheckboxGroupComponent, RadioGroupComponent } from '@cookingenie/forms';
import { AvatarComponent } from '@cookingenie/avatar';

const ImportModules = [
  IconsComponent,
  ButtonModule,
  ClickOutsideDirective,
  CalendarComponent,
  PaginationComponent,
  ReactiveFormsModule,
  SkeletonLoaderComponent,
  TooltipDirective,
  UiDialogModule,
  OrderDetailCardComponent,
  RadioGroupComponent,
  CheckboxGroupComponent,
  AvatarComponent
];

@NgModule({
  imports: [
    CommonModule,
    ImportModules,
    RouterModule.forChild(ordersRoutes),
  ],
  declarations: [ordersRoutingDeclarations],
  exports: [],
})
export class OrdersModule { }
