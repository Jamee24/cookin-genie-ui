import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { BsDropdownModule } from 'ngx-bootstrap/dropdown';
import { BsDatepickerModule } from 'ngx-bootstrap/datepicker';
import { TooltipModule } from 'ngx-bootstrap/tooltip';
import { MaterialModule } from '../../material.module';
import { NgSelectModule } from '@ng-select/ng-select';
import { SharedModule } from './../../shared/shared.module';
import {
  SubAdminManagementRoutingDeclarations,
  SubAdminManagementRoutingModule,
} from './sub-admin-management-routing.module';

const ImportModules = [
  FormsModule,
  ReactiveFormsModule,
  BsDropdownModule.forRoot(),
  BsDatepickerModule.forRoot(),
  TooltipModule.forRoot(),
  MaterialModule,
  NgSelectModule,
  SharedModule,
];

@NgModule({
  declarations: [SubAdminManagementRoutingDeclarations],
  imports: [CommonModule, SubAdminManagementRoutingModule, ImportModules],
})
export class SubAdminManagementModule {}
