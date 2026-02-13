import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  PyamentsRoutingDeclarations,
  PyamentsRoutingDeclarationsModule,
} from './payments..routing.module';
import { MaterialModule } from '../../material.module';
import { MatMenuModule } from '@angular/material/menu';
import { CompletedDisbursementComponent } from './components/completed-disbursement/completed-disbursement.component';
import { SharedModule } from '../../shared/shared.module';
import { RejectedDisbursementComponent } from './components/rejected-disbursement/rejected-disbursement.component';
import { DashboardFilterComponent } from '@cookingenie/dashboard-filters';
import { AdminModuleRoutingDeclarations } from '../admin-module-routing.module';
import { AdminModuleModule } from '../admin-module.module';
import { AdminFilterOrderComponent, AdminSearchComponent, TotalRecordsComponent } from '@cookingenie/ui';
import { FilterSearchComponent } from '@cookingenie/filter-search';

@NgModule({
  declarations: [
    PyamentsRoutingDeclarations,
    CompletedDisbursementComponent,
    RejectedDisbursementComponent,
  ],

  imports: [
    CommonModule,
    MatMenuModule,
    PyamentsRoutingDeclarationsModule,
    MaterialModule,
    SharedModule,
    DashboardFilterComponent,
    AdminFilterOrderComponent,
    AdminSearchComponent,
    TotalRecordsComponent,
    FilterSearchComponent,
    // AdminModuleModule
  ],
})
export class PaymentsModule {}
