import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { featuresAuthRoutes, AuthRoutesDeclarations } from './lib.routes';
import { ReactiveFormsModule } from '@angular/forms';
import { ButtonModule } from '@cookingenie/button';
import { CheckboxComponent, OtpInputComponent } from '@cookingenie/forms';
import { IconsComponent } from '@cookingenie/icons';
import { ToastrComponent } from '@cookingenie/toastr';
import { NgxMaskDirective, NgxMaskPipe, provideNgxMask } from 'ngx-mask';

@NgModule({
  imports: [
    CommonModule,
    ReactiveFormsModule,
    ButtonModule,
    IconsComponent,
    CheckboxComponent,
    OtpInputComponent,
    ToastrComponent,
    NgxMaskDirective,
    NgxMaskPipe,
    RouterModule.forChild(featuresAuthRoutes),
  ],
  providers: [
    provideNgxMask()
  ],
  declarations: [AuthRoutesDeclarations],
  exports: [],
})
export class FeaturesAuthModule { }
