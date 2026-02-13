import { ReactiveFormsModule } from '@angular/forms';
import { ButtonModule } from '@cookingenie/button';
import { IconsComponent } from '@cookingenie/icons';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { modifyTipRoutes, modifyTipRoutesDeclarations } from './lib.routes';
import { TipFormComponent } from '@cookingenie/tip-form';
import { OrderSummaryComponent } from '@cookingenie/card';
import { BillingModule } from '@cookingenie/billing';
import { SkeletonLoaderComponent } from '@cookingenie/skeleton-loader';

const ImportModules = [
  IconsComponent,
  ButtonModule,
  ReactiveFormsModule,
  TipFormComponent,
  OrderSummaryComponent,
  BillingModule,
  SkeletonLoaderComponent,
]

@NgModule({
  imports: [CommonModule, ImportModules, RouterModule.forChild(modifyTipRoutes)],
  declarations: [modifyTipRoutesDeclarations],
  exports: [],
})
export class ModifyTipModule { }
