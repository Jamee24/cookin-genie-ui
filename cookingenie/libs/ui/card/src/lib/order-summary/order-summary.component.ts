import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  HostBinding,
  Input,
  OnInit,
  Output,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { AddToCartItem, Cart, CartComboItem, CartDishItem, CartGiftCardItem, CartItemType, CartMealPrepItem, CartUpdateStreamData, OverlayService, OverlayType, PricePersonInfo } from '@cookingenie/utility';
import { PricePersonDropdownComponent } from '@cookingenie/dropdown';
import { IconsComponent } from '@cookingenie/icons';
import { ButtonModule } from '@cookingenie/button';
import { SkeletonLoaderComponent } from '@cookingenie/skeleton-loader';
import { Router, RouterModule } from '@angular/router';
import { Store } from '@ngrx/store';
import { clearSearch, initialFiltersState, selectUserData, setSelectedFilters } from '@cookingenie/data-store';
import { AvatarComponent } from '@cookingenie/avatar';

export interface SummaryGroupMenuItem {
  id: string;
  name: string;
  sequence: number;
  items: CartDishItem[];
}

export interface SummaryServiceStyle {
  id: string;
  serviceType: string;
  servicePrice: number;
  sequenceNo?: number;
  mobileDescription?: string;
  customerDescription?: string;
  person?: number;
}

export enum SummaryCartAction {
  CHECKOUT,
  UPDATE_ITEM,
  DELETE_ITEM,
  VIEW_MENU
}

export interface SummaryCartActionEvent {
  type: SummaryCartAction;
  itemId?: string;
  portion?: number;
  price?: number;
  itemType?: number;
  genieId?: string;
  menuItemId?: string;
  data?: CartUpdateStreamData | null
}

// const BASE = 'tw-flex tw-flex-col tw-p-6 tw-border tw-overflow-visible tw-rounded-2xl tw-border-stone-200 tw-border-opacity-30 tw-overflow-hidden tw-bg-stone-100 tw-bg-opacity-30';
const BASE = '';

@Component({
  selector: 'cg-order-summary',
  standalone: true,
  imports: [
    CommonModule,
    PricePersonDropdownComponent,
    IconsComponent,
    ButtonModule,
    SkeletonLoaderComponent,
    RouterModule,
    AvatarComponent,
  ],
  templateUrl: './order-summary.component.html',
  styleUrls: ['./order-summary.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OrderSummaryComponent implements OnInit{

  @Input() chefName!: string;
  @Input() chefImage!: string;
  @Input() address!: string;
  @Input() arrivalDate: string | null = '';
  @Input() arrivalTime: string | null = '';
  @Input() mealReadyTime!: string;
  @Input() set menuList(list: CartDishItem[]) {
    this._menuList = list;
    this.groupedMenuItems = this.groupMenuItems(list);
  };
  @Input() comboList: CartComboItem[] = [];
  @Input() giftCardList: CartGiftCardItem[] = [];
  @Input() mealPrepList: CartMealPrepItem[] = [];
  @Input() serviceInfo?: SummaryServiceStyle | null = null;
  @Input() showPayment = false;
  @Input() couponDiscount = 0;
  @Input() giftCardDiscount = 0;
  @Input() walletDiscount = 0;
  @Input() tipAmount = 0;
  @Input() showCheckout = false;
  @Input() hasCheckout = false;
  @Input() price = 0;
  @Input() remainingAmount = 0;
  @Input() isLoaded = false;
  @Input() isEmpty = false;
  @Input() emptyURL = '/explore/chef';
  @Input() emptyBtn = 'Find me chef';
  @Input() isDisabled = false;
  @Input() isDisabledAlacartePortions = false;
  @Input() isDisabledComboPortion = false;
  @Input() isModifyOrder = false;
  @Input() isModifyDishes = false;
  @Input() cardAmount = 0;
  @Input() minOrderValue = 0;
  @Input() cart: Cart | null = null;
  @Input() serviceFee=0;
  @Input() additionalAmount=0;
  @Input() inititalCartVal=0;
  public serviceFeePercent!:number;

  @Output() cartChanges = new EventEmitter<SummaryCartActionEvent>();
  public cartItemType = CartItemType;


  constructor(private store: Store, private router: Router, private overlayService: OverlayService) { }

  @HostBinding('class') private twClasses = `${BASE}`;

  _menuList: CartDishItem[] = [];
  groupedMenuItems: any[] = [];

  ngOnInit(): void {
    this.store.select(selectUserData).subscribe((res) => {
      if (res) {
        this.serviceFeePercent=Number(res.serviceFeePercent);
      }
    });
  }

  private groupMenuItems(items: CartDishItem[]): SummaryGroupMenuItem[] {
    const groupItemMap = new Map<string, SummaryGroupMenuItem>();
    items?.forEach((item) => {
      const { categoryId, categoryName, categorySequence } = item;
      const category = groupItemMap.get(categoryId);

      if (category) {
        category.items.push(item);
      } else {
        groupItemMap.set(categoryId, {
          id: categoryId,
          name: categoryName,
          sequence: categorySequence,
          items: [item],
        });
      }
    });

    const groupedList = Array.from(groupItemMap.values());
    groupedList.sort((a, b) => a.sequence - b.sequence);
    return groupedList;
  }

  onPortionSelectedChanged(change: PricePersonInfo, itemId: string, menuItemId: string, itemType: number): void {
    if (!this.isModifyOrder) {
      this.cartChanges.emit({
        type: SummaryCartAction.UPDATE_ITEM,
        itemId,
        portion: change.portion,
        price: change.price,
        itemType
      });
    } else {
      this.cartChanges.emit({
        type: SummaryCartAction.UPDATE_ITEM,
        itemId: menuItemId,
        portion: change.portion,
        price: change.price,
        itemType
      });
    }
  }

  onDeleteClicked(itemId: string, menuItemId: string): void {
    if (!this.isModifyOrder) {
      this.cartChanges.emit({
        type: SummaryCartAction.DELETE_ITEM,
        itemId
      });
    }
    else {
      this.cartChanges.emit({
        type: SummaryCartAction.DELETE_ITEM,
        itemId: menuItemId
      });
    }
  }

  onCheckoutClicked(): void {
    this.cartChanges.emit({
      type: SummaryCartAction.CHECKOUT
    });
  }

  getCartPortion(op: PricePersonInfo[]): PricePersonInfo {
    if (!this.isModifyOrder) {
      const option = op.find(o => o.isCartPortion);
      return option ? option : op[0];
    }
    else {
      const option = op.find(o => o.isOrderPortion);
      return option ? option : op[0];
    }
  }

  goToChefMenu(): void {
    this.cartChanges.emit({
      type: SummaryCartAction.VIEW_MENU
    });
  }

  getFormattedAddress() {
    if (!this.address) {
      return '';
    }
    return this.address.split(',').map(line => line.trim()).join(', <br />');
  }

  clearSearchFilters(): void {
    this.store.dispatch(clearSearch({ isHomePage: false }));
    this.store.dispatch(setSelectedFilters({
      selectedFilters: {
        ...initialFiltersState.selectedFilters
      }
    }));
    this.router.navigate(['/explore/chef']);
  }

  handleCheckoutReschedule(): void {
    this.overlayService.setOverlay({
      type: OverlayType.TAKE_CART_SLOT,
      data: {
        item: {} as AddToCartItem,
        cart: this.cart,
        fromChefDetail: false,
        selectedDate: this.arrivalDate || '',
        selectedTime: this.mealReadyTime || '',
      },
    });
  }
}
