import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import {
  MealPrepRoutingDeclarations,
  MealPrepRoutingModule,
} from './meal-prep-routing.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { SharedModule } from '../../shared/shared.module';
import { NgSelectModule } from '@ng-select/ng-select';
import { BsDropdownModule } from 'ngx-bootstrap/dropdown';
import { MaterialModule } from './../../material.module';
import { PopoverModule } from 'ngx-bootstrap/popover';
import { TooltipModule } from 'ngx-bootstrap/tooltip';
import { ImageUploadComponent, SearchBoxComponent, TotalRecordsComponent } from '@cookingenie/ui';
import { FilterListingPipe, GenieSearchFilterPipe, NumericDirective } from '@cookingenie/utility';

const ImportModules = [
  ReactiveFormsModule,
  FormsModule,
  SharedModule,
  MaterialModule,
  NgSelectModule,
  TooltipModule.forRoot(),
  BsDropdownModule.forRoot(),
  PopoverModule.forRoot(),
  NumericDirective,
  ImageUploadComponent,
  FilterListingPipe,
  GenieSearchFilterPipe,
  SearchBoxComponent,
  TotalRecordsComponent
];

@NgModule({
  declarations: [MealPrepRoutingDeclarations],
  imports: [CommonModule, MealPrepRoutingModule, ImportModules],
})
export class MealPrepModule {}
