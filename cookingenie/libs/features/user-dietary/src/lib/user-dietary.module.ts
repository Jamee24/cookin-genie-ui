import { ButtonModule } from '@cookingenie/button';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { userDietaryRoutes, userDietaryRoutesDeclarations } from './lib.routes';
import { DietaryComponent } from '@cookingenie/dietary';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { IconsComponent } from '@cookingenie/icons';

const ImportModules = [
  DietaryComponent,
  IconsComponent,
  ButtonModule,
  FormsModule,
  ReactiveFormsModule,
];

@NgModule({
  imports: [
    CommonModule,
    ImportModules,
    RouterModule.forChild(userDietaryRoutes),
  ],
  declarations: [userDietaryRoutesDeclarations],
  exports: [],
})
export class UserDietaryModule {}
