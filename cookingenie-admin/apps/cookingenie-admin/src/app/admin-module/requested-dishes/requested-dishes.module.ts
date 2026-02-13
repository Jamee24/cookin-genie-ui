import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import {
  RequestedDishesRoutingModule,
  RequestedDishesRoutingDeclarations,
} from './requested-dishes-routing.module';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { BsDropdownModule } from 'ngx-bootstrap/dropdown';
import { NgSelectModule } from '@ng-select/ng-select';
import { SharedModule } from '../../shared/shared.module';
import { BsDatepickerModule } from 'ngx-bootstrap/datepicker';
import { FileModelComponent, TotalRecordsComponent } from '@cookingenie/ui';
import { NumericDirective } from '@cookingenie/utility';

const ImportModules = [
  ReactiveFormsModule,
  FormsModule,
  SharedModule,
  NgSelectModule,
  BsDropdownModule.forRoot(),
  BsDatepickerModule.forRoot(),
  NumericDirective,
  TotalRecordsComponent
];

@NgModule({
  declarations: [RequestedDishesRoutingDeclarations],
  imports: [CommonModule, RequestedDishesRoutingModule, ImportModules, FileModelComponent],
})
export class RequestedDishesModule {}
