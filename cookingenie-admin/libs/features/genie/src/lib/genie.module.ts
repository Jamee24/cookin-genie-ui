import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { GenieRoutingDeclarations, genieRoutes } from './lib.routes';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { GenieOtherInformationComponent, TotalRecordsComponent, AddGenieIntroductionVideoComponent, SkeletonLoaderComponent } from '@cookingenie/ui';
import { PaginationModule } from 'ngx-bootstrap/pagination';
import { RatingModule } from 'ngx-bootstrap/rating';
import { PopoverModule } from 'ngx-bootstrap/popover';
import { TooltipModule } from 'ngx-bootstrap/tooltip';
import { BsDropdownModule } from 'ngx-bootstrap/dropdown';
import { NgxMaskDirective, NgxMaskPipe, provideNgxMask } from 'ngx-mask';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatMenuModule } from '@angular/material/menu';
import { MatIconModule } from '@angular/material/icon';
import { AddGenieDialogComponent } from '@cookingenie/add-genie-dialog';
import { AddGenieBankAccountComponent, AddGenieCoverImageComponent, ConfirmationModalComponent, DishRawmaterialComponent, GenieDishComponent, OrderDetailViewComponent, RequestAdvancePaymentComponent, NotifyModalComponent, CandidateInformationModalComponent } from '@cookingenie/dialog';
import { DatepickerCalendarComponent, FullCalendarComponent, ManageWeeklyAvailabilityComponent, RangeSelectionDropdownComponent } from '@cookingenie/availability';
import { BsDatepickerModule } from 'ngx-bootstrap/datepicker';
import { MatDialogModule } from '@angular/material/dialog';
import { StarRatingComponent, AdminStarRatingComponent, ReviewGraphComponent, ReviewFormComponent } from '@cookingenie/ui';
import { ModalModule } from 'ngx-bootstrap/modal';
import { MatButtonModule } from '@angular/material/button';
import { AddressPipe, ClickOutsideDirective } from '@cookingenie/utility';
import { FilterSearchComponent } from '@cookingenie/filter-search';
import { ImageCropperModule } from 'ngx-image-cropper';

const ImportModules = [
  NotifyModalComponent,
  TotalRecordsComponent,
  GenieOtherInformationComponent,
  AddGenieIntroductionVideoComponent,
  AddGenieDialogComponent,
  ConfirmationModalComponent,
  FullCalendarComponent,
  ManageWeeklyAvailabilityComponent,
  RangeSelectionDropdownComponent,
  DatepickerCalendarComponent,
  AddGenieBankAccountComponent,
  DishRawmaterialComponent,
  GenieDishComponent,
  RequestAdvancePaymentComponent,
  OrderDetailViewComponent,
  StarRatingComponent,
  AdminStarRatingComponent,
  ReviewGraphComponent,
  AddGenieCoverImageComponent,
  SkeletonLoaderComponent,
  FilterSearchComponent,
  ReviewFormComponent,

  PaginationModule.forRoot(),
  RatingModule.forRoot(),
  PopoverModule.forRoot(),
  TooltipModule.forRoot(),
  BsDropdownModule.forRoot(),
  BsDatepickerModule.forRoot(),
  ModalModule.forRoot(),
  NgxMaskDirective,
  NgxMaskPipe,
  MatTooltipModule,
  MatMenuModule,
  MatIconModule,
  MatDialogModule,
  MatButtonModule,
  ClickOutsideDirective,
]

@NgModule({
  declarations: [
    GenieRoutingDeclarations
  ],
  imports: [
    CommonModule,
    RouterModule.forChild(genieRoutes),
    ImportModules,
    FormsModule,
    ReactiveFormsModule,
    AddressPipe,
    CandidateInformationModalComponent,
    ImageCropperModule
  ],
  providers: [
    provideNgxMask()
  ],
})
export class GenieModule { }


