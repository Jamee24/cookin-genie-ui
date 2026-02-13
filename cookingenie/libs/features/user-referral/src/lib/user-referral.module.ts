import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import {
  userReferralRoutes,
  userReferralRoutesDeclarations,
} from './lib.routes';
import { ButtonModule } from '@cookingenie/button';
import { IconsComponent } from '@cookingenie/icons';
import { ReactiveFormsModule } from '@angular/forms';
import { NgxMaskDirective, NgxMaskPipe, provideNgxMask } from 'ngx-mask';
import { ShareModule } from 'ngx-sharebuttons';

const ImportModules = [
  ReactiveFormsModule,
  ButtonModule,
  IconsComponent,
  NgxMaskDirective,
  NgxMaskPipe,
  ShareModule
];

@NgModule({
  imports: [
    CommonModule,
    ImportModules,
    RouterModule.forChild(userReferralRoutes),
  ],
  declarations: [userReferralRoutesDeclarations],
  providers: [
    provideNgxMask()
  ],
  exports: [],
})
export class UserReferralModule {}
