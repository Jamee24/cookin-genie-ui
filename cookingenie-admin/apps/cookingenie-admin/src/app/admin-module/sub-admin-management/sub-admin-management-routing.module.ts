import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { RoleGuardTypes } from '@cookingenie/utility';
import { ManageSubAdminComponent } from './components/manage-sub-admin/manage-sub-admin.component';

const routes: Routes = [
  {
    path: '',
    component: ManageSubAdminComponent,
    data: { roles: [RoleGuardTypes.Admin] },
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
  declarations: [],
})
export class SubAdminManagementRoutingModule {}

export const SubAdminManagementRoutingDeclarations = [ManageSubAdminComponent];
