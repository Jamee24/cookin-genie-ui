import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { giftRoutes, giftRoutingDeclarations } from './lib.routes';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { BsDropdownModule } from 'ngx-bootstrap/dropdown';
import { BsDatepickerModule } from 'ngx-bootstrap/datepicker';
import { TooltipModule } from 'ngx-bootstrap/tooltip';
import { NgSelectModule } from '@ng-select/ng-select';
import { SlickCarouselModule } from 'ngx-slick-carousel';
import { TotalRecordsComponent } from '@cookingenie/ui';
import { PaginationModule } from 'ngx-bootstrap/pagination';
import { OrderDetailViewComponent } from '@cookingenie/dialog';
import { NgxMaskDirective, NgxMaskPipe, provideNgxMask } from 'ngx-mask';
import { NumericDirective } from '@cookingenie/utility';

const ImportModules = [
  BsDropdownModule.forRoot(),
  BsDatepickerModule.forRoot(),
  TooltipModule.forRoot(),
  PaginationModule.forRoot(),
  NgSelectModule,
  NgxMaskDirective,
  NgxMaskPipe,
  SlickCarouselModule,
  TotalRecordsComponent,
  OrderDetailViewComponent,
  NumericDirective,
];

@NgModule({
  declarations: [giftRoutingDeclarations],
  imports: [
    CommonModule,
    RouterModule.forChild(giftRoutes),
    FormsModule,
    ReactiveFormsModule,
    ImportModules,
  ],
  exports: [],
  providers: [
    provideNgxMask()
  ]
})
export class GiftModule { }
