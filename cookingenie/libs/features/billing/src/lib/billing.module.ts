import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { billingRoutes, billingRoutingDeclarations } from './lib.routes';
import { BillingCardComponent } from '@cookingenie/card';
import { ReactiveFormsModule } from '@angular/forms';
import { ButtonModule } from '@cookingenie/button';
import { IconsComponent } from '@cookingenie/icons';
import { UiDialogModule } from '@cookingenie/dialog';
import { SkeletonLoaderComponent } from '@cookingenie/skeleton-loader';
import { ComponentHostDirective } from '@cookingenie/utility';
import { BillingComponent } from './billing/billing.component';

const importModules = [
  ButtonModule,
  IconsComponent,
  UiDialogModule,
  ReactiveFormsModule,
  BillingCardComponent,
  ComponentHostDirective,
  SkeletonLoaderComponent,
]

@NgModule({
  imports: [
    CommonModule,
    RouterModule.forChild(billingRoutes),
    importModules
  ],
  declarations: [BillingComponent, billingRoutingDeclarations],
  exports: [BillingComponent],
})
export class BillingModule {}
