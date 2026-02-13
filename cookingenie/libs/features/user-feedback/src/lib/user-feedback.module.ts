import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { userFeedbackRoutes, userFeedbackRoutesDeclarations } from './lib.routes';
import { IconsComponent } from '@cookingenie/icons';
import { ButtonModule } from '@cookingenie/button';
import { InitialsPipe } from '@cookingenie/utility';

const ImportModules =[
  IconsComponent,
  ButtonModule,
]

@NgModule({
  imports: [
    CommonModule,
    ImportModules,
    InitialsPipe,
    RouterModule.forChild(userFeedbackRoutes)
  ],
  declarations: [userFeedbackRoutesDeclarations],
  exports: [],
})
export class UserFeedbackModule { }
