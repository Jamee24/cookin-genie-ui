import { TipForGenieComponent } from './components/tip-for-genie/tip-for-genie.component';
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [{ path: '', component: TipForGenieComponent }];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class TipForGenieRoutingModule {}
