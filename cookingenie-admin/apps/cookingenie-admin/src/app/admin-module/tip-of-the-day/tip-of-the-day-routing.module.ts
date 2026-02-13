import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { TipOfTheDayComponent } from './components/tip-of-the-day/tip-of-the-day.component';

const routes: Routes = [
  { path: '', redirectTo: '/tip-of-the-day/list', pathMatch: 'full' },
  { path: 'list', component: TipOfTheDayComponent },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class TipOfTheDayRoutingModule {}

export const TipOfTheDayRoutingDeclarations = [TipOfTheDayComponent];
