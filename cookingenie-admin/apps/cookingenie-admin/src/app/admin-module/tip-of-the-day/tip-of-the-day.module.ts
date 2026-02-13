import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import {
  TipOfTheDayRoutingModule,
  TipOfTheDayRoutingDeclarations,
} from './tip-of-the-day-routing.module';
import { TipOfTheDayComponent } from './components/tip-of-the-day/tip-of-the-day.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { TooltipModule } from 'ngx-bootstrap/tooltip';

@NgModule({
  declarations: [TipOfTheDayRoutingDeclarations],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    TooltipModule,
    TipOfTheDayRoutingModule,
  ],
})
export class TipOfTheDayModule {}
