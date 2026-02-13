import { ChangeDetectionStrategy, Component, ElementRef, EventEmitter, HostBinding, Input, OnInit, Output, Renderer2, ViewChild } from '@angular/core';
import { ToastrService } from '@cookingenie/toastr';
import { CustomizeSpecialEvent, getFormattedGenieName, ChefSpecial, OverlayService, OverlayType, AddToCartItem, Search, CartItemType, Cart, PricePersonInfo } from '@cookingenie/utility';
import { AddDishEvent, SummaryCartAction, SummaryCartActionEvent } from '@cookingenie/card';
import { Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { CartState, initialCartState, selectCartState, selectSearchInfo, updateCartItem } from '@cookingenie/data-store';
import { CartHanderService } from '@cookingenie/explore';

@Component({
  selector: 'cg-chef-special-card-list',
  templateUrl: './chef-special-list.component.html',
  styleUrls: ['./chef-special-list.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ChefSpecialListComponent implements OnInit {
  // @Input() set specialsList(list: ChefSpecial[] | null) {
  //   this._specialsList = list || [];
  //   const listSize = this._specialsList.length;
  //   this.maxWidth = 480 * listSize + 24 * (listSize - 1) - 1110;
  // }
  @Input() set specialsList(list: ChefSpecial[] | null) {
    this._specialsList = list || [];
    const listSize = this._specialsList.length;
    this.maxContainerWidth = 480 * listSize + 24 * (listSize - 1);
    this.isHide = !listSize;
  }
  @Input() showChefInfo = false;
  @Input() isLoaded = false;
  @Input() size: 'sm' | 'lg' | 'full' = 'full';
  @Input() cart: Cart | null = null;

  @Output() customizeSpecial = new EventEmitter<CustomizeSpecialEvent>();

  @ViewChild('cardContainer') cardContainer!: ElementRef<HTMLDivElement>;
  @ViewChild('chefSpecialSetion') chefSpecialSetion!: ElementRef<HTMLDivElement>;
  @ViewChild('chefCard') chefCard!: ElementRef<HTMLDivElement>;

  @HostBinding('class.tw-hidden') isHide = false;

  currentPage = 0;
  pageSize = 2;
  maxWidth = 0;
  maxContainerWidth = 0;
  containerWidth = 0;

  _specialsList: any[] = [];
  private cartState: CartState = initialCartState;
  private searchInfo!: Search;
  private selectedPrice: PricePersonInfo = { price: 0, portion: 0 };

  constructor(
    private renderer: Renderer2,
    private cartHandlerService: CartHanderService,
    private alertService: ToastrService,
    private router: Router,
    private overlayService: OverlayService,
    private store: Store,
  ) { }

  ngOnInit(): void {
    this.store.select(selectSearchInfo).subscribe({
      next: (search) => {
        this.searchInfo = search
        // if (this.searchInfo.date) {
        //   if (this.searchInfo.date.preferredDate) {
        //     const splitDate = this.searchInfo.date.preferredDate.split('-');
        //     this.selectedCalendarDate = startOfMonth(new Date(Number(splitDate[0]), Number(splitDate[1]) - 1, Number(splitDate[2]), 0, 0, 0));
        //   }
        // }
      }
    })

    this.store.select(selectCartState).subscribe({
      next: cartState => {
        this.cartState = cartState;
      }
    });
  }

  get getSection() {
    return this.chefSpecialSetion?.nativeElement?.clientWidth;
  }

  get getChefCardElem() {
    return this.chefCard?.nativeElement?.clientWidth;
  }

  // addToCart(ev: AddDishEvent, combo: ChefSpecial): void {
  //   if ((ev.type === 'add' || ev.type === 'update') && ev.selectedPrice) {
  //     if (this.showChefInfo) {
  //       this.router.navigate([
  //         '/explore',
  //         'genie',
  //         getFormattedGenieName(combo.genieName),
  //         combo.genieId,
  //         'combo',
  //         combo.comboId,
  //         ev.selectedPrice.portion,
  //         ev.selectedPrice.price,
  //       ]);
  //     } else {
  //       this.customizeSpecial.emit({
  //         type: ev.type,
  //         comboId: combo.comboId,
  //         portion: ev.selectedPrice.portion,
  //         price: ev.selectedPrice.price,
  //       });
  //     }
  //   } else if (ev.type === 'update_portion' && ev.selectedPrice) {
  //     this.customizeSpecial.emit({
  //       type: ev.type,
  //       comboId: combo.comboId,
  //       portion: ev.selectedPrice.portion,
  //       price: ev.selectedPrice.price,
  //     });
  //   } else if (ev.type === 'update_instruction' && ev.instruction) {
  //     this.customizeSpecial.emit({
  //       type: ev.type,
  //       comboId: combo.comboId,
  //       instruction: ev.instruction,
  //     });
  //   }
  // }

  onCustomizeChefSpecial(ev: AddDishEvent, combo: ChefSpecial): void {
    if ((ev.type === 'update') && ev.selectedPrice) {
      this.router.navigate(['chef-special', combo.comboId]);
      return
    }
    if ((ev.type === 'add' && ev.selectedPrice) && this.cart && this.cart.comboItemList.length > 0 && combo.genieId === this.cart.genieId) {
      this.alertService.info("You cannot add more than one Chef Special in a cart. Please reach out to us at Support@cookingenie.com for any queries.");
      return;
    }
    if (ev.type === 'add' && this.cart && (this.cart.mealPrepCollection.length > 0 || this.cart.basketDetails.length > 0) && combo.genieId === this.cart.genieId) {
      this.alertService.info("You can select one category (A la carte, Chef special, Meal prep) in this order. Please reach out to us at Support@cookingenie.com for any queries.");
    }
    if (ev.type === 'update_portion' && ev.selectedPrice) {
      const payload: SummaryCartActionEvent = {
        type: SummaryCartAction.UPDATE_ITEM,
        itemId: combo.cartDetailId ? combo.cartDetailId : '',
        portion: ev.selectedPrice.portion,
        price: ev.selectedPrice.price,
      }
      this.updateComboCartPortion(payload)
      return;
    }
    const zipCode = this.cartState.zipCode || this.searchInfo.location?.zipCode;
    const address = this.cartState.address || this.searchInfo.location.formattedAddress;
    const genieId = combo.genieId;
    const data: AddToCartItem = {
      genieId: combo.genieId,
      portionSize: ev && ev.selectedPrice ? ev.selectedPrice?.portion : 0,
      price: ev && ev.selectedPrice ? ev.selectedPrice?.price : 0,
      itemType: CartItemType.Combo,
      itemId: combo.comboId,
      genieName: combo.genieName,
    }
    const selectedDate = this.cartState.dateTimeSlot.date || this.searchInfo.date?.preferredDate;
    const selectedTime = this.cartState.dateTimeSlot.time || this.searchInfo.time;
    this.overlayService.setOverlay({
      type: OverlayType.SEARCH_INFO,
      data: {
        item: data,
        zipCode,
        address,
        selectedDate,
        selectedTime,
        genieId,
        fromChefDetail: true,
        isCustomizeChefSpecial: true
      },
    });
    // this.router.navigate(['genie', getFormattedGenieName(combo.genieName), combo.genieId, 'chef-special', combo.comboId]);
  }

  updateComboCartPortion(changes: SummaryCartActionEvent): void {
    if (changes.type === SummaryCartAction.UPDATE_ITEM && changes.itemId && changes.portion && changes.price) {
      this.store.dispatch(updateCartItem({ itemId: changes.itemId, portion: changes.portion, price: changes.price, itemType: CartItemType.Combo })
      );
    }
  }

  changePage(direction: 'prev' | 'next'): void {
    this.maxWidth = this.maxContainerWidth - this.getSection;
    this.containerWidth = this.getChefCardElem + 24;
    if (direction === 'prev') {
      this.currentPage--;
    } else {
      this.currentPage++;
    }

    const offset = this.containerWidth * this.currentPage > this.maxWidth ? this.maxWidth : this.containerWidth * this.currentPage;

    this.renderer.setStyle(
      this.cardContainer.nativeElement,
      'transform',
      `translateX(-${offset}px)`
    );
  }

  getIsAddedToCart(special: ChefSpecial): boolean {
    if (special.isCartPortion) {
      return special.isCartPortion;
    }
    return special.comboPriceJson.some((op) => op.isCartPortion);
  }

  handleAvalarClick(genieId: string, genieName: string): void {
    this.router.navigate(['/genie', getFormattedGenieName(genieName), genieId]);
  }

  redirectTo(combo: ChefSpecial): void {
    this.router.navigate(['chef-special', combo.comboId]);
    if (this.selectedPrice) {
      const obj = {
        comboId: combo.comboId,
        portion: this.selectedPrice.portion,
        price: this.selectedPrice.price,
      }
      this.overlayService.setCustomizeComboPricePortion(obj);
    }
  }

  getSelectePricePortion(pp: PricePersonInfo): void {
    this.selectedPrice = pp;
  }
}
