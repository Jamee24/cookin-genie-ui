import { Component, OnInit } from '@angular/core';
import { Location } from '@angular/common';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import {
  FormControl,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { NgxMaskDirective, NgxMaskPipe, provideNgxMask } from 'ngx-mask';
import { IconsComponent } from '@cookingenie/icons';
import { ToggleTagComponent } from '@cookingenie/tag';
import { SkeletonLoaderComponent } from '@cookingenie/skeleton-loader';
import {
  CG_REGEX,
  CartItemPayload,
  DeviceInfo,
  EMPTY_GUID,
  GenieBasicInfo,
  GiftCardCommunication,
  LocalStorageService,
  MetaService,
  Search
} from '@cookingenie/utility';
import { Store } from '@ngrx/store';
import { addToCart, selectCartGenieInfo, selectDeviceInfo, selectUserId } from '@cookingenie/data-store';
import { GiftCardService } from '../gift-card.service';
import { GiftCard } from '../gift-card.model';
import { finalize } from 'rxjs';
import { Title, Meta } from '@angular/platform-browser';
import { ButtonModule } from '@cookingenie/button';


@Component({
  selector: 'cg-gift-card-purchase',
  standalone: true,
  imports: [
    CommonModule,
    IconsComponent,
    FormsModule,
    ReactiveFormsModule,
    ToggleTagComponent,
    SkeletonLoaderComponent,
    NgxMaskDirective,
    NgxMaskPipe,
    ButtonModule
  ],
  providers: [
    provideNgxMask()
  ],
  templateUrl: './gift-card-purchase.component.html',
})
export class GiftCardPurchaseComponent implements OnInit {
  giftCardDetails: GiftCard | null = null;
  cardId = '';
  cartId = '';
  cartGenieInfo: GenieBasicInfo | null = null;
  price = 25;
  message = 'Your gift message comes here..';
  customPrice!: any
  emailSelected = false;
  textSelected = false;
  pdfSelected = true;
  amountSelection!: number;
  recipientEmail = new FormControl('', [Validators.required, Validators.pattern(CG_REGEX.email)]);
  recipientPhone = new FormControl('', [Validators.required, Validators.pattern(/^\d{10}$/)]);
  result = false;
  isLoaded = false;
  searchInfo!: Search;
  deviceInfo: DeviceInfo = {
    browser: '',
    device: '',
    ipAddress: '',
  };

  customerId = EMPTY_GUID;

  amountList = [
    { label: '$25', value: 25, selected: true },
    { label: '$50', value: 50, selected: false },
    { label: '$75', value: 75, selected: false },
    { label: '$100', value: 100, selected: false },
    { label: '$120', value: 120, selected: false },
  ];

  sharingMethodList = [
    { label: 'Email', selected: false },
    { label: 'Text', selected: false },
    { label: 'Print', selected: true },
  ];

  selectQuantity = [1, 2, 3, 4, 5];
  deliverySeleted!: string;
  enableRecipientComm = true;
  showMessage = "*This gift card will be sent directly to the recipient's phone no."

  public purchaseForm!: FormGroup;

  constructor(
    private giftCardService: GiftCardService,
    private _route: ActivatedRoute,
    private location: Location,
    private localStorageService: LocalStorageService,
    private store: Store,
    private title: Title,
    private meta: Meta,
    private metaService: MetaService,
  ) { }

  ngOnInit() {
    this.cardId = this._route.snapshot.paramMap.get('GiftId') || '';
    this.cartId = this.localStorageService.getDataWithoutEncrypt('cartId') || '';

    this.store.select(selectUserId).subscribe({
      next: userId => {
        this.customerId = userId;
      }
    });

    this.store.select(selectDeviceInfo).subscribe({
      next: deviceInfo => {
        this.deviceInfo = deviceInfo;
      }
    });

    this.store.select(selectCartGenieInfo).subscribe({
      next: cartGenie => {
        this.cartGenieInfo = cartGenie;
      }
    });

    // Initialize Gift Card Form
    this.purchaseForm = new FormGroup({
      recipientName: new FormControl('', [Validators.required]),
      recipientPhone: new FormControl('', [Validators.required, Validators.pattern(/^\d{10}$/)]),
      price: new FormControl<number>(25),
      giftMessage: new FormControl(''),
      quantity: new FormControl<number>(1),
    });

    if (this.pdfSelected && !this.emailSelected && !this.textSelected) {
      this.purchaseForm.removeControl('recipientPhone');
    }

    this.getGiftCardInfo(this.cardId);
    this.setTitleAndMeta();
  }

  setTitleAndMeta(): void {
    this.title.setTitle("Gift Cards at CookinGenie | The Perfect Personal Chef Experience");
    const description: HTMLMetaElement | null = this.meta.getTag('name="description"');
    if (description) { this.meta.removeTagElement(description) };
    this.meta.addTag({
      name: 'description',
      content: "CookinGenie has a wide selection of gift cards for special occasions. Gift the perfect dining experience with healthy home-cooked meals to your friends, family, and coworkers."
    });
    this.metaService.createCanonicalURL();
    this.metaService.createAlternativeCanonicalURL();
  }

  preventDefault(e: any) {
    if (e.which != 8 && e.which != 0 && e.which < 48 || e.which > 57) {
      e.preventDefault();
    }
  }

  priceUpdate(price: number, type: string): void {
    this.amountList.map((val) => {
      if (type === val.label) {
        val.selected = true;
      } else {
        val.selected = false;
      }
    });

    if (type !== 'custom') {
      this.customPrice = '';
    }
    this.price = price;
    if (price <= 0) {
      this.purchaseForm.get('price')?.setValue(null);
    } else {
      this.purchaseForm.get('price')?.setValue(price);
    }
  }

  validateInput(event: any): void {
    const inputChar = String.fromCharCode(event.charCode);
    const newValue = this.customPrice ? this.customPrice.toString() + inputChar : inputChar;
    const parsedValue = parseFloat(newValue);
    if (isNaN(parsedValue) || parsedValue <= 0 || !/^\d$/.test(inputChar)) {
      event.preventDefault();
    }
  }

  updateMessage(message: string): void {
    this.message = message;
    if (message == '') {
      this.message = 'Your gift message comes here..';
    }
    this.purchaseForm.get('giftMessage')?.setValue(message);
  }

  deliveryMode(val: any) {
    this.deliverySeleted = val.toString()
    if (this.deliverySeleted === 'print' && (this.textSelected || this.emailSelected)) {
      this.pdfSelected = !this.pdfSelected;
      this.enableRecipientComm = false;
      if (!this.textSelected && !this.pdfSelected && !this.emailSelected) {
        this.purchaseForm.addControl('recipientPhone', this.recipientPhone);
      }
    } else if (this.deliverySeleted === 'email') {
      if (!this.emailSelected) {
        this.purchaseForm.addControl('recipientEmail', this.recipientEmail);
      }
      else {
        this.purchaseForm.removeControl('recipientEmail');
      }
      this.emailSelected = !this.emailSelected;
      this.enableRecipientComm = true;
      if (!this.textSelected && !this.pdfSelected) {
        this.purchaseForm.addControl('recipientPhone', this.recipientPhone);
      }

    } else if (this.deliverySeleted === 'text') {
      if (!this.textSelected) {
        this.purchaseForm.addControl('recipientPhone', this.recipientPhone);
      }
      else {
        this.purchaseForm.removeControl('recipientPhone');
      }
      this.textSelected = !this.textSelected;
      this.enableRecipientComm = true;
    }
    if (!this.pdfSelected && !this.emailSelected && !this.textSelected) {
      this.pdfSelected = true;
      this.purchaseForm.removeControl('recipientPhone');
      this.enableRecipientComm = true;
    }

    this.showMessage = ''
    if (this.emailSelected) {
      this.showMessage += "*This gift card will be sent directly to the recipient's email"
      // Gift card will be sent to the provided email
    }
    if (this.textSelected) {
      if (this.showMessage) {
        this.showMessage += ' and phone no.';
      } else {
        this.showMessage += "*This gift card will be sent directly to the recipient's phone no."
        // 'Gift card will be sent to the provided phone no'
      }
    }
  }

  goBack(): void {
    this.location.back();
  }

  onSubmit(): void {
    if (!this.giftCardDetails) {
      return;
    }

    const giftCardCommunicationModel: GiftCardCommunication[] = [];

    if (this.textSelected) {
      giftCardCommunicationModel.push({
        communicationType: 2,
        communicationValue: this.purchaseForm.get('recipientPhone')?.value as string,
      });
    }
    if (this.emailSelected) {
      giftCardCommunicationModel.push({
        communicationType: 1,
        communicationValue: this.purchaseForm.get('recipientEmail')?.value,
      });
    }

    if (this.pdfSelected) {
      giftCardCommunicationModel.push({
        communicationType: 3,
        communicationValue: '',
      });
      this.purchaseForm.valid;
    }

    const regexPattern = /\s+/g;
    const recipientName = this.purchaseForm.get('recipientName')?.value.replace(regexPattern, " ");

    const giftPayload: CartItemPayload = {
      cartId: this.cartId || EMPTY_GUID,
      itemType: 2,
      genieId: this.cartGenieInfo?.genieId || EMPTY_GUID,
      itemId: this.cardId,
      itemName: this.giftCardDetails.name,
      instruction: this.purchaseForm.get('giftMessage')?.value,
      portionSize: this.purchaseForm.get('quantity')?.value,
      price: this.purchaseForm.get('price')?.value || 25,
      recipientName: recipientName,
      cartComboItemEditDetail: [],
      giftCardCommunicationModel,
      customerId: this.customerId || EMPTY_GUID,
      device: this.deviceInfo.device,
      browser: this.deviceInfo.browser,
      ipAddress: this.deviceInfo.ipAddress
    };

    this.store.dispatch(addToCart({
      payload: giftPayload
    }));
  }

  handleInput(event: any) {
    if (event.which === 32 && !this.purchaseForm.controls['recipientName'].value.length)
      event.preventDefault();
  }

  private getGiftCardInfo(id: string): void {
    this.giftCardService.getGiftCard(id)
      .pipe(finalize(() => (this.isLoaded = true)))
      .subscribe({
        next: giftCard => {
          this.giftCardDetails = giftCard;
        }
      });
  }
}
