import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { TipDisbursementComponent } from './tip-disbursement.component';

const routes: Routes = [
  { path: '', redirectTo: 'pay-tip', pathMatch: 'full' },
  { path: 'pay-tip', component: TipDisbursementComponent },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class TipDisbursementRoutingModule {}
