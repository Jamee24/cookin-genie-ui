import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Step1Component } from './src/lib/step1/step1.component';
import { checkoutRoues } from './src/lib/lib.routes';
import { RouterModule } from '@angular/router';

import { ButtonModule } from '@cookingenie/button';
import { IconsComponent } from '@cookingenie/icons';
import { UiDialogModule } from '@cookingenie/dialog';
import { ImageCropperModule } from 'ngx-image-cropper';
import { ReactiveFormsModule } from '@angular/forms';
import { NgxMaskDirective, NgxMaskPipe } from 'ngx-mask';
import { LandingComponent } from './src/lib/landing/landing.component';
import { SteperModule } from '@cookingenie/steper';
import { OrderSummaryComponent } from '@cookingenie/card';
import { ServiceStyleFormComponent } from '@cookingenie/forms';


const importedModules = [
  ButtonModule,
  IconsComponent,
  UiDialogModule,
  ImageCropperModule,
  ReactiveFormsModule,
  NgxMaskDirective,
  NgxMaskPipe,
  OrderSummaryComponent,
  ServiceStyleFormComponent
];

@NgModule({
  declarations: [LandingComponent],
  imports: [
    CommonModule,
    RouterModule.forChild(checkoutRoues),
    Step1Component,
    importedModules,
    SteperModule,
  ],
})
export class CheckoutModule {}
