import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { Meta } from '@angular/platform-browser';
import { ActivatedRoute, Router } from '@angular/router';
import { AddDishEvent, CustomizeChefSpecialCardComponent } from '@cookingenie/card';
import { selectCart, selectSearchInfo, updateCartItemInstruction } from '@cookingenie/data-store';
import { DialogComponent } from '@cookingenie/dialog';
import { CartHanderService } from '@cookingenie/explore';
import { AddToCartComboItems, AddToCartItem, Cart, CartComboItem, CartItemType, ChefSpecialDetail, Genie, GenieTagInfo, LocalStorageService, MenuService, OverlayService, OverlayType, PricePersonInfo, Search, getFormattedGenieName } from '@cookingenie/utility';
import { Store } from '@ngrx/store';
import { Subscription, finalize, timer } from 'rxjs';
import { environment as env } from '@env/environment';

@Component({
  selector: 'cg-chef-specials',
  templateUrl: './chef-specials.component.html',
  styleUrls: ['./chef-specials.component.scss'],
})
export class ChefSpecialsComponent implements OnInit, OnDestroy {

  @ViewChild('DeleteConfirmationModal') DeleteConfirmationModal!: DialogComponent;
  @ViewChild('customizeChefSpecialCardComponent') customizeChefSpecialCardComponent!: CustomizeChefSpecialCardComponent
  public genieId = '';
  public comboId = '';
  public cartId = '';
  public genieTagInfo: GenieTagInfo[] = [];
  // public comboDetail: ChefSpecialDetail | null = null;
  public comboDetail = {} as ChefSpecialDetail;
  public searchInfo!: Search;
  public preSelectedPortion = 0;
  public preSelectedPrice = 0;
  public isComboAlreadyLoaded = false;
  // GENIE
  public isComboLoaded = false;
  public genie: Genie | null = null;
  // ADD TO CART
  public selectedPrice = {} as PricePersonInfo;
  public comboPayload!: AddToCartItem;
  public courseWithNoDish = '';
  public isDisabled = true;
  public cart: Cart | null = null;
  public totalCheckoutPrice = 0;
  public perPortionPrice = 0;
  private sub$ = new Subscription();

  constructor(
    private menuService: MenuService,
    private activatedRoute: ActivatedRoute,
    private router: Router,
    private store: Store,
    private overlayService: OverlayService,
    private cartHandlerService: CartHanderService,
    private localStorageService: LocalStorageService,
    private meta: Meta,
  ) { }

  ngOnInit(): void {
    this.comboId = this.activatedRoute.snapshot['params']['comboId'];
    this.cartId = this.localStorageService.getDataWithoutEncrypt('cartId') as string || '';

    if (this.comboId) {
      this.getChefSpecialDetail();
    }

    this.sub$.add(
      this.store.select(selectSearchInfo).subscribe({
        next: (search) => {
          this.searchInfo = search
        },
      })
    );
    this.sub$.add(
      this.overlayService.getCustomizeComboPricePortion().subscribe({
        next: (res) => {
          if (res) {
            this.preSelectedPortion = res.portion;
            this.preSelectedPrice = res.price;
          }
        }
      })
    );
    this.sub$.add(
      this.overlayService.cartUpdatedStream.subscribe({
        next: ({type}) => {
          if (type === CartItemType.Combo) {
            this.comboDetail = {} as ChefSpecialDetail;
            this.getChefSpecialDetail();
          }
        },
      })
    );
    this.sub$.add(
      this.store.select(selectCart).subscribe({
        next: (cart) => {
          this.cart = null;
          if (cart) {
            timer(0).subscribe(() => {
              this.cart = cart;
              let cartComboItem: CartComboItem | null = null;
              if (this.cart.comboItemList.length > 0) {
                const findItem = this.cart.comboItemList.find(x => x.comboId === this.comboDetail.comboId);
                cartComboItem = findItem ? findItem : null;
                if (cartComboItem) {
                  this.selectedPrice = {
                    portion: cartComboItem.portionSize,
                    price: cartComboItem.price,
                  }
                  this.totalCheckoutPrice = cartComboItem.price;
                }
              }
            });
          }
        }
      })
    );
  }

  getChefSpecialDetail(): void {
    this.menuService.getComboDetail(this.comboId, null, this.cartId)
      .pipe(finalize(() => (this.isComboLoaded = true)))
      .subscribe({
        next: (res) => {
          if (res) {
            this.genieId = res.genieId;
            this.comboDetail = res;
            this.isComboAlreadyLoaded = true;
            this.perPortionPrice = this.getPerportionPrice(this.comboDetail.portionSize);
            let cartComboItem = {} as CartComboItem;
            if ((this.cart && this.cart.comboItemList.length > 0) && (this.comboDetail.genieId === this.cart?.genieId)) {
              const findItem = this.cart.comboItemList.find(x => x.comboId === this.comboDetail.comboId);
              // cartComboItem = findItem ? findItem : null;
              if (findItem) {
                cartComboItem = findItem;
                this.selectedPrice = {
                  portion: cartComboItem.portionSize,
                  price: cartComboItem.price,
                }
                this.totalCheckoutPrice = cartComboItem.price;
              } else {
                this.selectedPrice = {
                  portion: this.preSelectedPortion ? this.preSelectedPortion : this.comboDetail.portionPriceJson[0].portion,
                  price: this.preSelectedPrice ? this.preSelectedPrice : this.comboDetail.portionPriceJson[0].price,
                }
                this.totalCheckoutPrice = this.preSelectedPrice ? this.preSelectedPrice : this.comboDetail.portionPriceJson[0].price;
              }
            } else {
              if (this.preSelectedPortion && this.preSelectedPrice) {
                this.selectedPrice = {
                  portion: this.preSelectedPortion,
                  price: this.preSelectedPrice,
                }
                this.totalCheckoutPrice = this.preSelectedPrice;
              } else {
                this.selectedPrice = {
                  portion: this.comboDetail.portionPriceJson[0].portion,
                  price: this.comboDetail.portionPriceJson[0].price,
                }
                this.totalCheckoutPrice = this.comboDetail.portionPriceJson[0].price;
              }
            }
            const tagInfo = {
              city: res.city,
              state: res.state,
              rating: res.rating,
            } as ChefSpecialDetail;
            this.setGenieTagInfo(tagInfo);

            setTimeout(() => {
              if (this.customizeChefSpecialCardComponent) {
                this.customizeChefSpecialCardComponent.onAddUpdateCombo();
              }
            }, 1000);

            this.setMeta(this.comboDetail.bannerImagePath);
          }
        },
      });
  }

  setMeta(ogImage: string): void {
    this.meta.updateTag({ property: 'og:image', content: ogImage });
  }

  getPerportionPrice(portion: number): number {
    const findPportion = portion ? this.comboDetail.portionPriceJson.find(x => x.portion === portion) : this.comboDetail.portionPriceJson[0];
    return findPportion ? findPportion?.price / findPportion?.portion : 0;
  }

  private setGenieTagInfo(item: ChefSpecialDetail): void {
    if (item.city && item.state) {
      this.genieTagInfo.push({
        icon: 'other-location-filled',
        color: 'secondary-900',
        label: `${item.city}, ${item.state}`,
      });
    }

    this.genieTagInfo.push({
      icon: 'star',
      color: 'secondary-900',
      label: `${Number(item.rating || 0).toFixed(1)}`,
    });
  }

  onAddUpdateCombo(): void {
    this.isDisabled = true;
    timer(5000).subscribe(() => this.isDisabled = false);
    if (this.customizeChefSpecialCardComponent) {
      this.customizeChefSpecialCardComponent.onAddUpdateCombo('checkout');
    }
  }

  onPriceSelectionChange(priceInfo: PricePersonInfo): void {
    this.selectedPrice = priceInfo;
    this.totalCheckoutPrice = this.selectedPrice.price;
    this.perPortionPrice = this.getPerportionPrice(priceInfo.portion);
    this.calculateExtraPrice();
  }

  addUpdateComboToCart(comboPayload: AddToCartComboItems): void {
    this.comboPayload = comboPayload.payload;
    this.totalCheckoutPrice = comboPayload.payload.price ? comboPayload.payload.price : 0;
    this.calculateExtraPrice();
    if (comboPayload.type === 'checkout') {
      if (comboPayload.payload.courseWithNoDish != '') {
        this.courseWithNoDish = comboPayload.payload.courseWithNoDish
          ? comboPayload.payload.courseWithNoDish
          : '';
        this.DeleteConfirmationModal.openModal();
      } else {
        this.cartHandlerService.addToCart(
          this.comboPayload,
          this.searchInfo,
          false
        );
      }
    }
  }

  calculateExtraPrice(): void {
    if (this.comboPayload) {
      if (this.comboPayload.cartComboItemEditDetail && this.comboPayload.price) {
        const extraPrice = this.comboPayload.cartComboItemEditDetail.reduce((extraPrice, curVal) => {
          return curVal.isExtraDish ? extraPrice + (curVal.perPortionPrice ? (curVal.perPortionPrice) * this.selectedPrice.portion : 0) : extraPrice;
        }, 0);
        const totalPrice = this.totalCheckoutPrice + extraPrice;
        this.totalCheckoutPrice = totalPrice;
        this.comboPayload.portionSize = this.selectedPrice.portion;
      }
    }
  }

  onConfirmAddCombo() {
    this.DeleteConfirmationModal.closeModal();
    this.cartHandlerService.addToCart(this.comboPayload, this.searchInfo, false);
  }

  checkComboValidation(event: boolean): void {
    this.isDisabled = event;
  }

  onChangeScheduleSlot(): void {
    if (this.cart) {
      this.overlayService.setOverlay({
        type: OverlayType.TAKE_CART_SLOT,
        data: {
          item: {} as AddToCartItem,
          cart: this.cart,
          selectedDate: this.cart.availablityDate,
          selectedTime: this.cart.toTime,
          fromChefDetail: false,
        },
      });
    }
  }

  goBackToGenieProfile(): void {
    this.router.navigate(['genie', getFormattedGenieName(this.comboDetail.genieName), this.comboDetail.genieId]);
  }

  getGenieFirstName(name: string): string {
    return name ? name.split(' ')[0] : '';
  }

  updateInstruction(ev: AddDishEvent): void {
    if (ev.type === 'update_instruction' && ev.cartItemId && ev.itemId && ev.instruction) {
      this.store.dispatch(updateCartItemInstruction({ cartItemId: ev.cartItemId, menuItemId: ev.itemId, instructionNote: ev.instruction, isCombo: true, }));
    }
  }

  setDefaultOGImageMeta(): void {
    this.meta.updateTag({ property: 'og:image', content: `${env.webUrl}/assets/images/brand/cookingenie_logo.jpg` });
  }

  ngOnDestroy(): void {
    this.setDefaultOGImageMeta();
    this.sub$.unsubscribe();
  }

}
