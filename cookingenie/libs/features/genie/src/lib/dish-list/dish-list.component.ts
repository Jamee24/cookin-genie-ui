import { Component, ElementRef, Input, QueryList, ViewChildren, TrackByFunction, HostListener, Inject, PLATFORM_ID, AfterViewChecked, } from '@angular/core';
import { AddDishEvent } from '@cookingenie/card';
import { updateCartItem, updateCartItemInstruction } from '@cookingenie/data-store';
import { CartItemType, Search, getFormattedGenieName, Menu, MenuItem } from '@cookingenie/utility';
import { Store } from '@ngrx/store';
import { Router } from '@angular/router';
import { CartHanderService } from '@cookingenie/explore';
import { DOCUMENT, isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'cg-dish-list',
  templateUrl: './dish-list.component.html',
  styleUrls: ['./dish-list.component.scss'],
})
export class DishListComponent implements AfterViewChecked {

  @ViewChildren("sectionTarget") sectionTarget!: QueryList<ElementRef>;
  @Input() menu: Menu[] | null = [];
  @Input() showChefInfo = false;
  @Input() isLoaded = false;
  @Input() genieId!: string;
  @Input() genieName!: string;
  @Input() genieImagePath!: string | null;
  @Input() searchInfo!: Search;
  @Input() totalCount = 0;
  public selectedTabIndex = 0;
  private navBar: HTMLElement | null = null;
  private topMenuHeight = 0;
  private isBrowser: boolean;

  trackByCategoryId: TrackByFunction<Menu> = (index, category) => category.id;
  trackByDishId: TrackByFunction<MenuItem> = (index, dish) => dish.dishId;

  constructor(
    private store: Store,
    private router: Router,
    private cartHandlerService: CartHanderService,
    @Inject(DOCUMENT) private document: Document,
    @Inject(PLATFORM_ID) private platformId: object,
  ) {
    this.isBrowser = isPlatformBrowser(this.platformId);
  }

  ngAfterViewChecked(): void {
    this.getNavBarOffset()
  }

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
    } else if (ev.type === 'update_instruction' && cartItemId && ev.instruction) {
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

  getIngredientsArrary(val: string) {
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

  scrollToId(id: string, index: number,) {
    if (this.isBrowser) {
      this.selectedTabIndex = index;
      const getSectionPositon = this.document.getElementById(id)?.getBoundingClientRect();
      const getNavElemPostion = this.document.getElementById('alaCarteSubNav')?.getBoundingClientRect();
      const headerHeight = this.document.getElementById('header')?.getBoundingClientRect() || 0;
      window.scrollTo({
        behavior: 'smooth',
        top: Number(getSectionPositon?.top) - this.document.body.getBoundingClientRect().top - Number(getNavElemPostion?.height) - (headerHeight ? headerHeight.height + 30 : 50),
      });
    }
  }

  @HostListener('window:scroll', ['$event'])
  checkOffsetTop() {
    if (this.isBrowser) {
      const headerHeight = this.document.getElementById('header')?.getBoundingClientRect() || null;
      const getNavElemPostion = this.document.getElementById('alaCarteSubNav')?.getBoundingClientRect().height;
      let cur: any = [];
      // let fromTop = window.pageYOffset + this.topMenuHeight - 10;
      const fromTop = window.scrollY + this.topMenuHeight + Number(headerHeight?.height) + Number(getNavElemPostion);
      [...this.sectionTarget].map(function (item) {
        if (item?.nativeElement.offsetTop < fromTop) {
          cur.push(item?.nativeElement);
        }
      });
      cur = cur[cur.length - 1];
      const id = cur ? cur.id : "";

      if (id) {
        const findIndex = this.sectionTarget.map((x: any) => x.nativeElement.id).indexOf(id);
        this.selectedTabIndex = findIndex;
      } else {
        this.selectedTabIndex = 0;
      }
    }
  }

  getNavBarOffset(): void {
    if (this.isBrowser) {
      this.navBar = this.document.getElementById("alaCarteSubNav") || null;
      const chefNavCategoryHeight = this.document.getElementById('chefCategoriesNav')?.getBoundingClientRect().height || 0;
      const headerHeight = this.document.getElementById('header')?.getBoundingClientRect();
      if (this.navBar) {
        this.topMenuHeight = this.navBar.offsetHeight + 1;

        if (headerHeight) {
          this.navBar.style.top = Math.round(headerHeight.height) + Math.round(chefNavCategoryHeight) + 'px';
        }
      }
    }
  }
}
