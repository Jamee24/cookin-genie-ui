import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { ManageCGCommissionComponent } from './components/manage-cgcommission/manage-cgcommission.component';

const routes: Routes = [{ path: '', component: ManageCGCommissionComponent }];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
  declarations: [],
})
export class ManageCGCommissionRoutingModule {}

export const ManageCGCommissionRoutingDeclarations = [
  ManageCGCommissionComponent,
];
