import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import {
  CombosRoutingModule,
  CombosRoutingDeclarations,
} from './combos-routing.module';
import { SharedModule } from '../../shared/shared.module';
import { NgSelectModule } from '@ng-select/ng-select';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { TooltipModule } from 'ngx-bootstrap/tooltip';
import { MaterialModule } from '../../material.module';
import { BsDropdownModule } from 'ngx-bootstrap/dropdown';
import { PopoverModule } from 'ngx-bootstrap/popover';
import { ImageUploadComponent, TotalRecordsComponent } from '@cookingenie/ui';
import { NumericDirective, OrderByRelativrOrderPipe, SearchDishByNameFilter } from '@cookingenie/utility';

@NgModule({
  declarations: [
    CombosRoutingDeclarations
  ],
  imports: [
    CommonModule,
    CombosRoutingModule,
    ReactiveFormsModule,
    FormsModule,
    SharedModule,
    MaterialModule,
    NgSelectModule,
    TooltipModule.forRoot(),
    BsDropdownModule.forRoot(),
    PopoverModule.forRoot(),
    ImageUploadComponent,
    OrderByRelativrOrderPipe,
    SearchDishByNameFilter,
    NumericDirective,
    TotalRecordsComponent
  ],
})
export class CombosModule {}
