import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { error404Routes } from './lib.routes';
import { Page404Component } from './page-404/page-404.component';
import { ButtonModule } from '@cookingenie/button';

@NgModule({
  imports: [CommonModule, RouterModule.forChild(error404Routes), ButtonModule],
  declarations: [Page404Component],
})
export class Error404Module {}
