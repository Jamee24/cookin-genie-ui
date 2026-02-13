import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import {
  ReferralRoutingModule,
  ReferralRoutingDeclarations,
} from './referral-routing.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { BsDropdownModule } from 'ngx-bootstrap/dropdown';
import { BsDatepickerModule } from 'ngx-bootstrap/datepicker';
import { SharedModule } from '../../shared/shared.module';
import { TotalRecordsComponent } from '@cookingenie/ui';
import { OrderDetailViewComponent } from '@cookingenie/dialog';
// import { AdminModuleModule } from '../admin-module.module';

const ImportModules = [
  FormsModule,
  ReactiveFormsModule,
  BsDropdownModule.forRoot(),
  BsDatepickerModule.forRoot(),
  TotalRecordsComponent,
  OrderDetailViewComponent,
];

@NgModule({
  declarations: [ReferralRoutingDeclarations],
  imports: [
    CommonModule,
    ReferralRoutingModule,
    ImportModules,
    SharedModule,
    // AdminModuleModule,
  ],
})
export class ReferralModule {}
