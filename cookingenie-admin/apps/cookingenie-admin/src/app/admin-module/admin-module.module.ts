import { NgModule } from '@angular/core';
import {
  AdminModuleRoutingModule,
  AdminModuleRoutingDeclarations,
} from './admin-module-routing.module';
import { SharedModule } from '../shared/shared.module';
import { MaterialModule } from '../material.module';
// import { AddCuisineComponent } from './component/add-cuisine/add-cuisine.component';
import { DashboardFilterComponent } from '@cookingenie/dashboard-filters';

// Removed
// import { ProfileHeaderComponent } from './profile/components/profile-header/profile-header.component';

// import { EditProfileComponent } from './profile/component/sidebar/edit-profile.component';
// import { ProfileMenuComponent } from './genie-management/shared/profile-menu/profile-menu.component';
// import { AvailabilityProfileComponent } from './genie-management/shared/availability-profile/availability-profile.component';
// import { TimeAvailabilityComponent } from './genie-management/shared/time-availability/time-availability.component';
// import { ProfileOrderComponent } from './profile/component/profile-order.component';
// import { ProfileReviewComponent } from './profile/component/profile-review.component';
// import { UploadOrderImageComponent } from './genie-management/shared/upload-order-image/upload-order-image.component';
// import { AdminManageReviewComponent } from './genie-management/shared/admin-manage-review/admin-manage-review.component';
// import { GenieBankDetailsComponent } from './genie-management/shared/genie-bank-details/genie-bank-details.component';
// import { MenuRawMaterialComponent } from './profile/component/sidebar/menu-raw-material/menu-raw-material.component';
import { TimepickerModule } from 'ngx-bootstrap/timepicker';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { EditSchedularComponent } from './manage-scheduler/component/sidebar/edit-schedular.component';
import { CustomerProfileHeaderComponent } from './customer-profile/component/customer-profile-header.component';
import { CustomerProfileOrderComponent } from './customer-profile/component/customer-profile-order.component';
import { CustomerProfileGiftComponent } from './customer-profile/component/customer-profile-gift.component';
import { CustomerCartComponent } from './customer-profile/component/customer-cart.component';
import { CustomerAddressComponent } from './customer-profile/component/customer-address.component';
// import { UpdateOrderComponent } from './customer-profile/sidebar/update-order/update-order.component';

import { AddCustomerKitchenInfoComponent } from './component/add-customer-kitchen-info/add-customer-kitchen-info.component';

import { RatingModule } from 'ngx-bootstrap/rating';
// import { AdminCustomerFilterComponent } from './component/admin-customer-filter/admin-customer-filter.component';
// import { GenieOtherInformationComponent } from '../shared-modals/components/genie-other-information/genie-other-information.component';
// import { AddGenieIntroductionVideoComponent } from '../shared-modals/components/add-genie-introduction-video/add-genie-introduction-video.component';
import { TooltipModule } from 'ngx-bootstrap/tooltip';
import { PopoverModule } from 'ngx-bootstrap/popover';
import { NgSelectModule } from '@ng-select/ng-select';
import { RequestDishComponent } from './customer-profile/component/request-dish/request-dish.component';
import { SharedModalsModule } from './../shared-modals/shared-modals.module';
import { BsDropdownModule } from 'ngx-bootstrap/dropdown';
import { CreateCustomerOrderComponent } from './create-customer-order/create-customer-order.component';
import { ChangeGenieComponent } from './customer-profile/sidebar/change-genie/change-genie.component';
import { CustomSmsComponent } from './custom-sms/custom-sms.component';
import { OrderDetailViewComponent } from '@cookingenie/dialog';
import { AdminFilterOrderComponent, AdminSearchComponent, FileModelComponent, SearchBoxComponent, SkeletonLoaderComponent, TotalRecordsComponent } from '@cookingenie/ui';
import { AddressPipe, AddressSepratePipe, FilterListingPipe, NumericDirective, OutsideEventDirective } from '@cookingenie/utility';
import { CheckoutDialogComponent } from '@cookingenie/checkout-dialog';
import { EditCustomerDialogComponent } from '@cookingenie/edit-customer-dialog';
import { TipDialogComponent } from '@cookingenie/tip-dialog';
import { RescheduleDialogComponent } from '@cookingenie/reschedule-dialog';
import { FilterSearchComponent } from '@cookingenie/filter-search';
import { GenieAvailabilityComponent } from './genie-availability/genie-availability.component';
import { BsDatepickerModule } from 'ngx-bootstrap/datepicker';
import { NgxMaskDirective, NgxMaskPipe, provideNgxMask } from 'ngx-mask';

const ALL_IMPORTS = [
  TimepickerModule.forRoot(),
  RatingModule.forRoot(),
  TooltipModule.forRoot(),
  BsDropdownModule.forRoot(),
  PopoverModule.forRoot(),
  NgSelectModule,

  DashboardFilterComponent,
  OrderDetailViewComponent,
  FileModelComponent,
  SkeletonLoaderComponent,
  TotalRecordsComponent,
  AdminFilterOrderComponent,
  AdminSearchComponent,
  SearchBoxComponent,
  CheckoutDialogComponent,
  EditCustomerDialogComponent,
  TipDialogComponent,
  RescheduleDialogComponent,
  FilterSearchComponent,

  NumericDirective,
  AddressPipe,
  AddressSepratePipe,
  OutsideEventDirective,
  FilterListingPipe,
  NgxMaskDirective,
  NgxMaskPipe
]

@NgModule({
  providers: [provideNgxMask()],
  declarations: [
    AdminModuleRoutingDeclarations,
    CustomerAddressComponent,
    CustomerCartComponent,
    // AddCuisineComponent,
    CustomerProfileHeaderComponent,
    CustomerProfileOrderComponent,
    CustomerProfileGiftComponent,
    // EditProfileComponent,
    // ProfileMenuComponent,
    // AvailabilityProfileComponent,
    // TimeAvailabilityComponent,
    // ProfileOrderComponent,
    // ProfileReviewComponent,
    // UploadOrderImageComponent,
    // AdminManageReviewComponent,
    // GenieBankDetailsComponent,
    // MenuRawMaterialComponent,
    EditSchedularComponent,
    // UpdateOrderComponent,
    AddCustomerKitchenInfoComponent,
    // AdminCustomerFilterComponent,
    // AdminCustomerSearchComponent,
    RequestDishComponent,
    CreateCustomerOrderComponent,
    ChangeGenieComponent,
    CustomSmsComponent,
    GenieAvailabilityComponent,
  ],
  imports: [
    CommonModule,
    FormsModule,
    SharedModule,
    MaterialModule,
    AdminModuleRoutingModule,
    SharedModalsModule,
    BsDatepickerModule,
    ALL_IMPORTS,
  ],
  exports: [
    //OrderDetailViewComponent,
  ],
})
export class AdminModuleModule { }
