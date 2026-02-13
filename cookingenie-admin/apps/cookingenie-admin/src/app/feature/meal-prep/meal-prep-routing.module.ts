import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MealPrepComponent } from './components/meal-prep/meal-prep.component';
import { MealPrepListComponent } from './components/meal-prep-list/meal-prep-list.component';
import { MealPrepCreateComponent } from './components/meal-prep-create/meal-prep-create.component';
import { AddMealPrepDishesComponent } from './components/add-meal-prep-dishes/add-meal-prep-dishes.component';
import { MealPrepDishesListComponent } from './components/meal-prep-dishes-list/meal-prep-dishes-list.component';
import { ListViewComponent } from './components/list-view/list-view.component';
import { GroupViewComponent } from './components/group-view/group-view.component';

const routes: Routes = [
  {
    path: '',
    component: MealPrepComponent,
    children: [
      { path: '', redirectTo: '/meal-prep/list', pathMatch: 'full' },
      { path: 'list', component: MealPrepListComponent },
      { path: 'create', component: MealPrepCreateComponent },
      { path: 'update/:id', component: MealPrepCreateComponent },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
  declarations: [],
})
export class MealPrepRoutingModule {}

export const MealPrepRoutingDeclarations = [
  MealPrepComponent,
  MealPrepListComponent,
  MealPrepCreateComponent,
  AddMealPrepDishesComponent,
  MealPrepDishesListComponent,
  ListViewComponent,
  GroupViewComponent,
];
