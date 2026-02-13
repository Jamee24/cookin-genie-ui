import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { TagMasterComponent } from './components/tag-master/tag-master.component';

const routes: Routes = [
  { path: '', redirectTo: '/tags/list', pathMatch: 'full' },
  { path: 'list', component: TagMasterComponent },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
  declarations: [],
})
export class TagManagementRoutingModule {}

export const TagManagementRoutingDeclarations = [TagMasterComponent];
