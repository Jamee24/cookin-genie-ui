import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { TipForGenieRoutingModule } from './tip-for-genie-routing.module';
import { TooltipModule } from 'ngx-bootstrap/tooltip';
import { SharedModule } from '../../shared/shared.module';
import { TipForGenieComponent } from './components/tip-for-genie/tip-for-genie.component';
import { NumericDirective } from '@cookingenie/utility';

@NgModule({
  declarations: [TipForGenieComponent],
  imports: [
    CommonModule,
    TipForGenieRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    TooltipModule,
    SharedModule,
    NumericDirective
  ],
})
export class TipForGenieModule {}
