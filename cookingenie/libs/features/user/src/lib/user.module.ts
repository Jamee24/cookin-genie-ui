import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { userRoutes, userRoutingDeclarations } from './lib.routes';
import { IconsComponent } from '@cookingenie/icons';

@NgModule({
  imports: [CommonModule, IconsComponent, RouterModule.forChild(userRoutes)],
  declarations: [userRoutingDeclarations],
  exports: [],
})
export class UserModule {}
