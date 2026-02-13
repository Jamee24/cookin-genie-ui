import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TipDisbursementComponent } from './tip-disbursement.component';
import { PendingTipComponent } from './components/pending-tip/pending-tip.component';
import { CompletedTipComponent } from './components/completed-tip/completed-tip.component';
import { TipDisbursementRoutingModule } from './tip-disbursement-routing.module';
import { AdminModuleModule } from '../admin-module.module';
import { SharedModule } from '../../shared/shared.module';

@NgModule({
  declarations: [
    TipDisbursementComponent,
    PendingTipComponent,
    CompletedTipComponent,
  ],
  imports: [
    CommonModule,
    TipDisbursementRoutingModule,
    // AdminModuleModule,
    SharedModule,
  ],
})
export class TipDisbursementModule {

}
