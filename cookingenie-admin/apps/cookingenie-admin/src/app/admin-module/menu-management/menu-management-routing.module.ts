import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { MenusComponent } from './components/menus/menus.component';
import { BulkUpdateModalComponent } from './components/bulk-update-modal/bulk-update-modal.component';
import { MenuManagementComponent } from './components/menu-management/menu-management.component';
import { CuisinesComponent } from './components/cuisines/cuisines.component';
import { CategoryComponent } from './components/category/category.component';
import { DietariesComponent } from './components/dietaries/dietaries.component';

const routes: Routes = [
  {
    path: '',
    component: MenuManagementComponent,
    children: [
      {
        path: '',
        redirectTo: '/menu-management/bulk-update',
        pathMatch: 'full',
      },
      { path: 'bulk-update', component: MenusComponent },
      { path: 'cuisines', component: CuisinesComponent },
      { path: 'category', component: CategoryComponent },
      { path: 'dietary', component: DietariesComponent },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
  declarations: [],
})
export class MenuManagementRoutingModule {}

export const MenuManagementRoutingDeclarations = [
  MenuManagementComponent,
  MenusComponent,
  CuisinesComponent,
  CategoryComponent,
  BulkUpdateModalComponent,
  DietariesComponent,
];
