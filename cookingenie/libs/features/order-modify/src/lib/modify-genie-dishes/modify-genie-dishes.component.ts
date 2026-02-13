import { Component, EventEmitter, Input, Output, TrackByFunction } from '@angular/core';
import { AddDishEvent } from '@cookingenie/card';
import { ToastrService } from '@cookingenie/toastr';
import { CartDishItem, Menu, MenuItem } from '@cookingenie/utility';

export interface SummaryGroupMenuItem {
  id: string;
  name: string;
  sequence: number;
  items: CartDishItem[];
}

@Component({
  selector: 'cg-modify-genie-dishes',
  templateUrl: './modify-genie-dishes.component.html',
  styleUrls: ['./modify-genie-dishes.component.scss'],
})
export class ModifyGenieDishesComponent {
  @Input() menu: Menu[] | null = [];
  @Input() showChefInfo = false;
  @Input() isLoaded = false;
  @Input() isComboOrdered = false;
  @Input() set orderDishes(list: CartDishItem[]) {
    this._orderDishes = list;
    this.groupedMenuItems = this.groupMenuItems(list);
  };
  @Input() maxCategoryAllowed = 0;
  @Input() totalDishCount = 0;
  @Output() emitModifyDishes = new EventEmitter();

  _orderDishes: CartDishItem[] = [];
  groupedMenuItems: any[] = [];

  trackByCategoryId: TrackByFunction<Menu> = (index, category) => category.id;
  trackByDishId: TrackByFunction<MenuItem> = (index, dish) => dish.dishId;

  constructor(private alertService: ToastrService) {}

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


  onDishAdd(ev: AddDishEvent, dish: MenuItem, categoryId: string): void {

    if (this.isComboOrdered) {
      this.alertService.warning("You cannot add À la carte items as you have added a chef special to the order. Please reach out to us at Support@cookingenie.com for any queries.");
      return;
    } else {
      const categoryExist = this.groupedMenuItems?.find(x => x.id == categoryId);
      if (!categoryExist && this.groupedMenuItems.length == this.maxCategoryAllowed) {
        this.alertService.error('You can add maximum ' + this.maxCategoryAllowed + ' categories to this order. To add more, please contact at Support@Cookingenie.com');
        return;
      }
      if (categoryExist) {
        const findDishRestriction = this.menu?.find(x => x.categoryId == categoryId);
        const findDishesByCategory = this.groupedMenuItems?.find(x => x.id == categoryId);
        const dishExist = findDishesByCategory?.items?.find((x: any) => (x.menuItemId == dish.dishId));
        if (!dishExist && findDishesByCategory?.items?.length >= (findDishRestriction?.dishAllowed ? findDishRestriction?.dishAllowed : 0)) {
          this.alertService.error('You can add maximum ' + findDishRestriction?.dishAllowed + ' dishes on '+ findDishRestriction?.categoryName +'. To add more, please contact at Support@Cookingenie.com');
          return;
        }
      }
    }

    if (ev.type == 'update_portion') {
      dish.portionPriceList.forEach(x => {
        if (x.portion == ev.selectedPrice?.portion) {
          x.isOrderPortion = true;
        }
        else {
          x.isOrderPortion = false;
        }
      })
    }
    if (ev.type == 'add') {
      dish.isCartPortion = true;
      dish.isOrderPortion = true;
      dish.portionPriceList.forEach(x => {
        if (x.portion == ev.selectedPrice?.portion) {
          x.isOrderPortion = true;
        }
        else {
          x.isOrderPortion = false;
        }
      })
    }
    if (ev.type == 'update_instruction') {
      dish.instruction = ev.instruction;
    }

    if (ev.type == 'remove_instruction') {
      dish.instruction = '';
    }
    this.emitModifyDishes.emit(dish);
  }

  getIngredients(val: string): string {
    const parsedList: string[] = val ? JSON.parse(val) : '[]';
    return parsedList.join(' | ');
  }

  getIngredientsArrary(val:string) {
    const parsedList: string[] = val ? JSON.parse(val) : '[]';
    return parsedList
  }
}
