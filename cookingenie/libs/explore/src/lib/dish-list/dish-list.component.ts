import { Component, Input, OnInit, TrackByFunction } from '@angular/core';
import { AddDishEvent } from '@cookingenie/card';
import { CartHanderService } from '../shared/services/cart-hander.service';
import { updateCartItem, updateCartItemInstruction } from '@cookingenie/data-store';
import { CartItemType, Search, getFormattedGenieName, Menu, MenuItem } from '@cookingenie/utility';
import { Store } from '@ngrx/store';
import { Router } from '@angular/router';

@Component({
  selector: 'cg-dish-list',
  templateUrl: './dish-list.component.html',
  styleUrls: ['./dish-list.component.scss'],
})
export class DishListComponent {
  @Input() menu: Menu[] | null = [];
  @Input() showChefInfo = false;
  @Input() isLoaded = false;
  @Input() genieId!: string;
  @Input() genieName!: string;
  @Input() genieImagePath!: string | null;
  @Input() searchInfo!: Search;
  @Input() totalCount = 0;

  trackByCategoryId: TrackByFunction<Menu> = (index, category) => category.id;
  trackByDishId: TrackByFunction<MenuItem> = (index, dish) => dish.dishId;

  constructor(
    private store: Store,
    private router: Router,
    private cartHandlerService: CartHanderService
  ) {}

  onDishAdd(ev: AddDishEvent, dish: MenuItem): void {
    const cartItemId = dish.cartDetailId || dish.cartItemId || '';

    if (ev.type === 'add' && ev.selectedPrice) {
      this.cartHandlerService.addToCart({
        genieId: this.showChefInfo ? dish.genieId : this.genieId,
        genieName: this.showChefInfo ? dish.genieName : this.genieName,
        genieImagePath: this.showChefInfo ? dish.genieImagePath : this.genieImagePath,
        itemId: dish.dishId,
        itemName: dish.dishName,
        itemType: CartItemType.Dish,
        portionSize: ev?.selectedPrice?.portion,
        instruction: ev.instruction,
        cartComboItemEditDetail: [],
        giftCardCommunicationModel: []
      }, this.searchInfo, !this.showChefInfo);
    } else if (ev.type === 'update_portion' && cartItemId && ev.selectedPrice) {
      //Todo: Dispatch Update portion action
      this.store.dispatch(updateCartItem({
        itemId: cartItemId,
        portion: ev.selectedPrice.portion,
        price: ev.selectedPrice.price,
        itemType: CartItemType.Dish
      }));
    } else  if (ev.type === 'update_instruction' && cartItemId && ev.instruction) {
      //Todo: Dispatch Update instructions action
      this.store.dispatch(updateCartItemInstruction({
        cartItemId: cartItemId,
        menuItemId: dish.dishId,
        instructionNote: ev.instruction
      }));
    } else if (ev.type === 'remove_instruction' && cartItemId) {
      this.store.dispatch(updateCartItemInstruction({
        cartItemId: cartItemId,
        menuItemId: dish.dishId,
        instructionNote: ''
      }));
    }
  }

  getIngredients(val: string): string {
    const parsedList: string[] = val ? JSON.parse(val) : '[]';
    return parsedList.join(' | ');
  }

  getIngredientsArrary(val:string) {
    const parsedList: string[] = val ? JSON.parse(val) : '[]';
    return parsedList
  }

  getIsAddedToCart(dish: MenuItem): boolean {
    if (dish.isCartPortion) {
      return dish.isCartPortion;
    }
    return dish.portionPriceJson.some(op => op.isCartPortion);
  }

  handleAvatarClick(genieId: string, genieName: string): void {
    this.router.navigate(['/genie', getFormattedGenieName(genieName), genieId]);
  }
}
