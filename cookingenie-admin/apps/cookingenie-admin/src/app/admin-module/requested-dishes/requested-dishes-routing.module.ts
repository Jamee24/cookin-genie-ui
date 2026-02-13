import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { RequestedDishesComponent } from './components/requested-dishes/requested-dishes.component';
import { AssignDishRequestModalComponent } from './components/modal/assign-dish-request-modal/assign-dish-request-modal.component';

const routes: Routes = [{ path: '', component: RequestedDishesComponent }];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
  declarations: [],
})
export class RequestedDishesRoutingModule {}

export const RequestedDishesRoutingDeclarations = [
  RequestedDishesComponent,
  AssignDishRequestModalComponent,
];
