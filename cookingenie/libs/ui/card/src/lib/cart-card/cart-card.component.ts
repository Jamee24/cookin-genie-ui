import { ChangeDetectionStrategy, Component, EventEmitter, HostBinding, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CartComboItem, CartDishItem, CartGenieData, CartGiftCardItem, CartItemType, CartMealPrepItem, CartUpdateStreamData, PricePersonInfo } from '@cookingenie/utility';
import { AvatarComponent } from '@cookingenie/avatar';
import { IconsComponent } from '@cookingenie/icons';
import { SummaryCartAction, SummaryCartActionEvent, SummaryGroupMenuItem, SummaryServiceStyle } from '../order-summary/order-summary.component';
import { PricePersonDropdownComponent } from '@cookingenie/dropdown';
import { Store } from '@ngrx/store';
import { Router } from '@angular/router';
import { ButtonModule } from '@cookingenie/button';

const BASE = 'tw-p-4 tw-block tw-bg-white';

export interface Ix extends CartDishItem, CartComboItem, CartMealPrepItem { }

@Component({
  selector: 'cg-cart-card',
  standalone: true,
  imports: [CommonModule, IconsComponent, AvatarComponent, PricePersonDropdownComponent, ButtonModule],
  templateUrl: './cart-card.component.html',
  styleUrls: ['./cart-card.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CartCardComponent {

  @HostBinding('class') private twClasses = `${BASE}`;
  @Input() cartGenieInfo: CartGenieData | null = null;
  @Input() set menuList(list: CartDishItem[]) {
    this._menuList = list;
    this.groupedMenuItems = this.groupMenuItems(list);
  };
  @Input() comboList: CartComboItem[] = [];
  @Input() mealPrepList: CartMealPrepItem[] = [];
  @Input() giftCardList: CartGiftCardItem[] = [];
  @Input() serviceInfo?: SummaryServiceStyle | null = null;
  @Input() price = 0;
  @Input() isDisabled = false;
  @Output() cartChanges = new EventEmitter<SummaryCartActionEvent>();
  public _menuList: CartDishItem[] = [];
  public groupedMenuItems: any[] = [];
  public cartItemType = CartItemType;
  private cartItemData!: CartUpdateStreamData;

  constructor(
    private store: Store,
    private router: Router
  ) { }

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

  getCartPortion(op: PricePersonInfo[]): PricePersonInfo {
    const option = op.find(o => o.isCartPortion);
    return option ? option : op[0];
    // if (!this.isModifyOrder) {
    //   const option = op.find(o => o.isCartPortion);
    //   return option ? option : op[0];
    // }
    // else {
    //   const option = op.find(o => o.isOrderPortion);
    //   return option ? option : op[0];
    // }
  }

  goToChefMenu(): void {
    this.cartChanges.emit({
      type: SummaryCartAction.VIEW_MENU
    });
  }

  onCheckoutClicked(): void {
    this.cartChanges.emit({
      type: SummaryCartAction.CHECKOUT
    });
  }

  onDeleteClicked(itemId: string, menuItemId: string, itemType?: number, item?: any, genieId?: string): void {
    const data = {} as CartUpdateStreamData;
    if (item) {
      data.portionSize = item.portionSize;
    }
    data.itemId = menuItemId;
    data.genieId = genieId
    this.cartChanges.emit({
      type: SummaryCartAction.DELETE_ITEM,
      itemId,
      itemType,
      data
    });
  }
}
