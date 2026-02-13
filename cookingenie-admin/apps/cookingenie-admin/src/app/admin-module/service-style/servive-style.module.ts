import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { TooltipModule } from 'ngx-bootstrap/tooltip';
import { SharedModule } from '../../shared/shared.module';
import { ServiceStyleComponent } from './component/service-style/service-style.component';

const routes: Routes = [{ path: '', component: ServiceStyleComponent }];

@NgModule({
  declarations: [ServiceStyleComponent],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    TooltipModule,
    SharedModule,
    RouterModule.forChild(routes),
  ],
})
export class ServiveStyleModule {}
