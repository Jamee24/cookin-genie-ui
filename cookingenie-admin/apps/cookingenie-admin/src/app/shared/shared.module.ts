import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
// import { DeviceDetectorModule } from 'ngx-device-detector';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { TooltipModule } from 'ngx-bootstrap/tooltip';
import { PaginationModule } from 'ngx-bootstrap/pagination';
import { MaterialModule } from '../material.module';
import { SlickCarouselModule } from 'ngx-slick-carousel';
import { NgxMaskDirective, NgxMaskPipe, provideNgxMask } from 'ngx-mask';

// import { ImageToDataUrlModule } from "ngx-image2dataurl";
import { RouterModule } from '@angular/router';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { ModalModule } from 'ngx-bootstrap/modal';
import { ImageCropperModule } from 'ngx-image-cropper';

import { ImageUploadComponent, SkeletonLoaderComponent, TotalRecordsComponent, StarRatingComponent, AdminStarRatingComponent, FileModelComponent } from '@cookingenie/ui';
import { IdentityResolver, AddressPipe, AddressSepratePipe, InputNumberDirective, MinDirective, MaxDirective, NumericDirective, OutsideEventDirective, FilterByKeyPipe, FilterByKeyBooleanPipe, SearchDishByNameFilter, FilterListingPipe } from '@cookingenie/utility';

const ALL_IMPORTS = [
  SlickCarouselModule,
  PaginationModule,
  ImageCropperModule,
  TotalRecordsComponent,
  ImageUploadComponent,
  SkeletonLoaderComponent,
  StarRatingComponent,
  FileModelComponent,

  AddressSepratePipe,
  AddressPipe,
  InputNumberDirective,
  MinDirective,
  MaxDirective,
  NumericDirective,
  OutsideEventDirective,
  FilterByKeyPipe,
  FilterByKeyBooleanPipe,
  SearchDishByNameFilter,
  FilterListingPipe,
  NgxMaskDirective,
  NgxMaskPipe,
];

@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    MaterialModule,
    RouterModule,
    FormsModule,
    ReactiveFormsModule,
    MatAutocompleteModule,
    TooltipModule.forRoot(),
    ModalModule.forRoot(),
    // ImageToDataUrlModule,
    ALL_IMPORTS,
  ],
  exports: [
    // NgScrollbarModule,
    SlickCarouselModule,
    PaginationModule,
    FormsModule,
    NgxMaskDirective,
    NgxMaskPipe,
    ReactiveFormsModule,
    CommonModule,
    MatAutocompleteModule,
  ],
  providers: [IdentityResolver, provideNgxMask()],
})
export class SharedModule { }
