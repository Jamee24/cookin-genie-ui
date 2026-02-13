import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { becomeChefRoutes } from './lib.routes';

@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    RouterModule.forChild(becomeChefRoutes),
  ],
  exports: [RouterModule],
})
export class BecomeChefModule { }
