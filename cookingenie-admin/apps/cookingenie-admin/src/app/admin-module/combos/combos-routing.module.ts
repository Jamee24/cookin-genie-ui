import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { CombosComponent } from './components/combos/combos.component';
import { CombosListComponent } from './components/combos-list/combos-list.component';
import { CreateComboComponent } from './components/create-combo/create-combo.component';
import { ComboMenusComponent } from './components/combo-menus/combo-menus.component';
import { ListViewComponent } from './components/list-view/list-view.component';
import { GroupViewComponent } from './components/group-view/group-view.component';
import { ComboDetailComponent } from './components/combo-detail/combo-detail.component';
import { SearchGenieFilterPipe } from './components/Filter/SearchFilter';

const routes: Routes = [
  {
    path: '',
    component: CombosComponent,
    children: [
      { path: '', redirectTo: '/combo/list', pathMatch: 'full' },
      { path: 'list', component: CombosListComponent },
      { path: 'create', component: CreateComboComponent },
      { path: 'update/:comboId', component: CreateComboComponent },
      { path: 'resumeCombo/:comboId', component: CreateComboComponent },
      { path: '', redirectTo: '/combo/detail/:comboId', pathMatch: 'full' },
      { path: 'detail/:comboId', component: ComboDetailComponent },
      { path: 'status/statusId', component: CreateComboComponent },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
  declarations: [],
})
export class CombosRoutingModule {}

export const CombosRoutingDeclarations = [
  CombosComponent,
  CombosListComponent,
  CreateComboComponent,
  ComboMenusComponent,
  ListViewComponent,
  GroupViewComponent,
  ComboDetailComponent,
  SearchGenieFilterPipe,
];
