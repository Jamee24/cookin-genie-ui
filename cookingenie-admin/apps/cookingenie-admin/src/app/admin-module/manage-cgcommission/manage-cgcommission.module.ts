import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { SharedModule } from '../../shared/shared.module';
import { BsDropdownModule } from 'ngx-bootstrap/dropdown';
import { NgSelectModule } from '@ng-select/ng-select';
import { BsDatepickerModule } from 'ngx-bootstrap/datepicker';
import { TooltipModule } from 'ngx-bootstrap/tooltip';
import {
  ManageCGCommissionRoutingDeclarations,
  ManageCGCommissionRoutingModule,
} from './manage-cgcommission-routing.module';
import { NumericDirective } from '@cookingenie/utility';
const ImportModules = [
  FormsModule,
  ReactiveFormsModule,
  SharedModule,
  // MaterialModule,
  BsDropdownModule.forRoot(),
  BsDatepickerModule.forRoot(),
  TooltipModule.forRoot(),
  NgSelectModule,
  NumericDirective
];
@NgModule({
  declarations: [ManageCGCommissionRoutingDeclarations],
  imports: [CommonModule, ManageCGCommissionRoutingModule, ImportModules],
})
export class ManageCGCommissionModule {}
