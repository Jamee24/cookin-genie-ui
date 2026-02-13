import { NgModule } from '@angular/core';
import { CommonModule, CurrencyPipe, DecimalPipe } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MaterialModule } from '../material.module';
import { SharedModule } from '../shared/shared.module';
import { NgSelectModule } from '@ng-select/ng-select';
// import { GooglePlaceModule } from 'ngx-google-places-autocomplete';
import { OrderDetailViewComponent } from '@cookingenie/dialog';
import { BsDropdownModule } from 'ngx-bootstrap/dropdown';
// import { EditCustomerComponent } from './components/edit-customer/edit-customer.component';
import { CreateCustomerComponent } from './components/create-customer/create-customer.component';
import { EditOrderComponent } from './components/edit-order/edit-order.component';
import { AddressModalComponent } from './elements/address-modal/address-modal.component';
import { AddNewAddressFormComponent } from './elements/add-new-address-form/add-new-address-form.component';
import { DateTimeSlotComponent } from './elements/date-time-slot/date-time-slot.component';
import { MoreDishesModalComponent } from './elements/more-dishes-modal/more-dishes-modal.component';
import { MyCardsComponent } from './elements/my-cards/my-cards.component';
// import { CheckoutModalComponent } from './components/checkout-modal/checkout-modal.component';
import { CreateCustomerAddressComponent } from './components/create-customer-address/create-customer-address.component';
import { PaymentReceiveModalComponent } from './components/payment-receive-modal/payment-receive-modal.component';
import { MoreComboModalComponent } from './elements/more-combo-modal/more-combo-modal.component';
import { TooltipModule } from 'ngx-bootstrap/tooltip';
// import { TipModalComponent } from './components/tip-modal/tip-modal.component';
import { ViewChatModalComponent } from './components/view-chat-modal/view-chat-modal.component';
// import { SwiperModule } from 'swiper/angular';

import { PopoverModule } from 'ngx-bootstrap/popover';
import { TypeaheadModule } from 'ngx-bootstrap/typeahead';
import { ImageUploadComponent } from '@cookingenie/ui';
import { GoogleLocationSearchComponent } from '@cookingenie/google-location-search';
import { AddressPipe, FilterByKeyBooleanPipe, SearchFilter, GroupByPipe, NiceDateFormatPipe } from '@cookingenie/utility';
import { NgxMaskDirective, NgxMaskPipe, provideNgxMask } from 'ngx-mask';

@NgModule({
  providers: [CurrencyPipe, DecimalPipe, provideNgxMask()],
  declarations: [
    // EditCustomerComponent,
    CreateCustomerComponent,
    EditOrderComponent,
    AddressModalComponent,
    DateTimeSlotComponent,
    MoreDishesModalComponent,
    MyCardsComponent,

    // CheckoutModalComponent,
    AddNewAddressFormComponent,
    CreateCustomerAddressComponent,
    PaymentReceiveModalComponent,
    MoreComboModalComponent,
    // TipModalComponent,
    ViewChatModalComponent,
  ],
  imports: [
    CommonModule,
    FormsModule,
    BsDropdownModule.forRoot(),
    PopoverModule.forRoot(),
    TypeaheadModule.forRoot(),
    ReactiveFormsModule,
    MaterialModule,
    SharedModule,
    NgSelectModule,
    // GooglePlaceModule,
    TooltipModule,
    // SwiperModule,
    ImageUploadComponent,
    OrderDetailViewComponent,
    GoogleLocationSearchComponent,
    FilterByKeyBooleanPipe,
    AddressPipe,
    GroupByPipe,
    NiceDateFormatPipe,
    NgxMaskDirective, NgxMaskPipe, SearchFilter
  ],
  exports: [
    CreateCustomerComponent,
    CreateCustomerAddressComponent,
    // EditCustomerComponent,
    EditOrderComponent,
    AddressModalComponent,
    DateTimeSlotComponent,
    MoreDishesModalComponent,
    MyCardsComponent,
    AddNewAddressFormComponent,
    // CheckoutModalComponent,
    PaymentReceiveModalComponent,
    // TipModalComponent,
    ViewChatModalComponent,
  ],
})
export class SharedModalsModule {}
