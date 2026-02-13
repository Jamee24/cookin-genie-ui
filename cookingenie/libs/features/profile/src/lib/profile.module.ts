import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { profileRoutes, profileRoutingDeclarations } from './lib.routes';
import { RouterModule } from '@angular/router';
import { ButtonModule } from '@cookingenie/button';
import { IconsComponent } from '@cookingenie/icons';
import { UiDialogModule } from '@cookingenie/dialog';
import { ImageCropperModule } from 'ngx-image-cropper';
import { ReactiveFormsModule } from '@angular/forms';
import { NgxMaskDirective, NgxMaskPipe, provideNgxMask } from 'ngx-mask';
import { BillingCardComponent } from '@cookingenie/card';
import { CalendarComponent } from '@cookingenie/calendar';
import { ClickOutsideDirective } from '@cookingenie/utility';

const importedModules = [
  ButtonModule,
  IconsComponent,
  UiDialogModule,
  ImageCropperModule,
  ReactiveFormsModule,
  NgxMaskDirective,
  NgxMaskPipe,
  CalendarComponent,
  ClickOutsideDirective,
  IconsComponent
]

@NgModule({
  imports: [
    CommonModule,
    RouterModule.forChild(profileRoutes),
    importedModules,
  ],
  declarations: [profileRoutingDeclarations],
  providers: [
    provideNgxMask()
  ],
  exports: [],
})
export class ProfileModule { }
