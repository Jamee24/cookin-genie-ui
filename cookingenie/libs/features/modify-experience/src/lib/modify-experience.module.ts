import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { modifyExperienceRoutes, modifyExperienceRoutesDeclarations } from './lib.routes';
import { ButtonModule } from '@cookingenie/button';
import { IconsComponent } from '@cookingenie/icons';
import { DietaryComponent } from '@cookingenie/dietary';
import { ServiceStyleFormComponent } from '@cookingenie/forms';
import { OrderSummaryComponent } from '@cookingenie/card';
import { SkeletonLoaderComponent } from '@cookingenie/skeleton-loader';
import { BillingModule } from '@cookingenie/billing';

const ImportModules = [
  IconsComponent,
  ButtonModule,
  DietaryComponent,
  ServiceStyleFormComponent,
  OrderSummaryComponent,
  SkeletonLoaderComponent,
  BillingModule
];

@NgModule({
  imports: [
    CommonModule,
    ImportModules,
    RouterModule.forChild(modifyExperienceRoutes),
  ],
  declarations: [modifyExperienceRoutesDeclarations],
  exports: [],
})
export class ModifyExperienceModule { }
