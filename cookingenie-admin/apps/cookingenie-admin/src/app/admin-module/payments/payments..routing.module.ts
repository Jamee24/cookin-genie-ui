import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { AllDisbursementComponent } from './components/all.disbursements.component';
import { DisbursementComponent } from './components/disbursement/disbursement.component';

const routes: Routes = [
  { path: 'disbursement', component: AllDisbursementComponent },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
  declarations: [],
})
export class PyamentsRoutingDeclarationsModule {}

export const PyamentsRoutingDeclarations = [
  DisbursementComponent,
  AllDisbursementComponent,
];
