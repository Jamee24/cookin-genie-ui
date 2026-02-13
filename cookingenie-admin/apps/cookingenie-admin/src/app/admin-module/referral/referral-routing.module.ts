import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { ReferralListComponent } from './components/referral-list/referral-list.component';

const routes: Routes = [{ path: '', component: ReferralListComponent }];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
  declarations: [],
})
export class ReferralRoutingModule {}

export const ReferralRoutingDeclarations = [ReferralListComponent];
