import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { userChangePasswordRoutes, userChangePasswordRoutesDeclarations } from './lib.routes';
import { IconsComponent } from '@cookingenie/icons';
import { ButtonModule } from '@cookingenie/button';
import { ReactiveFormsModule } from '@angular/forms';

const ImportModules = [
  IconsComponent,
  ButtonModule,
  ReactiveFormsModule,
];

@NgModule({
  imports: [
    CommonModule,
    ImportModules,
    RouterModule.forChild(userChangePasswordRoutes),
  ],
  declarations: [userChangePasswordRoutesDeclarations],
  exports: [],
})
export class UserChangePasswordModule { }
