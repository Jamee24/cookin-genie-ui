import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  CouponManagementRoutingModule,
  CouponManagementRoutingDeclarations,
} from './coupon-management-routing.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { BsDropdownModule } from 'ngx-bootstrap/dropdown';
import { BsDatepickerModule } from 'ngx-bootstrap/datepicker';
import { TooltipModule } from 'ngx-bootstrap/tooltip';
import { MaterialModule } from '../../material.module';
import { NgSelectModule } from '@ng-select/ng-select';
import { DatePipe } from '@angular/common';
import { SharedModule } from '../../shared/shared.module';
import { AdminModuleModule } from '../admin-module.module';
import { QRCodeModule } from 'angularx-qrcode';
import { SharedModalsModule } from '../../shared-modals/shared-modals.module';
import { FilterByKeyPipe, NumericDirective } from '@cookingenie/utility';
import { OrderDetailViewComponent } from '@cookingenie/dialog';
const ImportModules = [
  FormsModule,
  ReactiveFormsModule,
  BsDropdownModule.forRoot(),
  BsDatepickerModule.forRoot(),
  TooltipModule.forRoot(),
  MaterialModule,
  NgSelectModule,
  SharedModule,
  SharedModalsModule,
  // AdminModuleModule,
  QRCodeModule,
  NumericDirective,
  OrderDetailViewComponent
];

@NgModule({
  declarations: [CouponManagementRoutingDeclarations],
  imports: [CommonModule, CouponManagementRoutingModule, ImportModules, FilterByKeyPipe],
  providers: [DatePipe],
})
export class CouponManagementModule {}
