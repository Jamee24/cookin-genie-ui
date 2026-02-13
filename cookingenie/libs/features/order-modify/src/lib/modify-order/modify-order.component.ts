import { BillingCard, CardInfo, CardsService, CartDishItem, CartItemType, ChefSpecial, ChefsService, CouponInfo, CustomizeSpecialEvent, EMPTY_GUID, FadeInAnimation, GiftCardInfo, Menu, ModifyMealPrep, OrderService, OrderStatusType, PricePersonInfo, SlideInOutAnimation, UpdatedChefSpecial, WalletInfo, deepClone, getFormattedGenieName } from '@cookingenie/utility';
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Subject, takeUntil, timer } from 'rxjs';
import { SummaryCartAction, SummaryCartActionEvent, SummaryServiceStyle } from '@cookingenie/card';
import { ToastrService } from '@cookingenie/toastr';
import { BillingComponent } from '@cookingenie/billing';
import { SpinnerService } from '@cookingenie/ui/spinner';
import { ModifyComboComponent } from '../modify-combo/modify-combo.component';

const INSUFFICIENT_FUNDS = "Insufficient funds, Please try with another card";

@Component({
  selector: 'cg-modify-order',
  templateUrl: './modify-order.component.html',
  styleUrls: ['./modify-order.component.scss'],
  animations: [SlideInOutAnimation, FadeInAnimation]
})
export class ModifyOrderComponent implements OnInit, OnDestroy {

  @ViewChild('billingComponentRef') billingComponentRef!: BillingComponent;
  @ViewChild('modifyComboComponent') modifyComboComponent!: ModifyComboComponent
  public orderId = '';
  public genieId = '';
  public orderData: any = null;
  public orderDishData: CartDishItem[] = [];
  // public orderComboData: CartComboItem[] = [];
  // public orderGiftData: CartGiftCardItem[] = [];
  public chefSpecialsList: ChefSpecial[] = [];
  public genieMenu: Menu[] = [];
  public isChefSpecialLoaded = false;
  public isMenuLoaded = false;
  public totalDishCount = 0;
  public updatedDish: any = null;
  public serviceInfo: SummaryServiceStyle | null = null;
  public giftInfo: GiftCardInfo = { giftCardId: '', giftCardDiscount: 0, giftCode: '' };
  public couponInfo: CouponInfo = { couponId: '', couponDiscount: 0, couponCode: '' };
  public walletInfo: WalletInfo = { amount: 0 };
  public cardInfo: CardInfo = { stripeCardId: '', stripeCustomerId: '', cardNo: '', cardAmount: 0 };
  public inititalCartVal=0;
  public orderAmount = 0;
  public couponDiscount = 0;
  public giftCardDiscount = 0;
  public walletDiscount = 0;
  public remainingAmount = 0;
  public cardAmount = 0;
  public modifiedServiceFee=0;
  public additionalAmount=0;
  public isComboOrdered = false;
  public isDishOrdered = false;
  public comboDetail: UpdatedChefSpecial | null = null;
  public addNewCardVisible = false;
  public selectedcard: BillingCard | null = null;
  public selectCardVisible = false;
  public purchasedGiftCardAmount = 0;
  public maxCategoryAllowed = 0;
  public orderedComboDetail: any = null;
  public minimumOrderValue = 0;
  public creditCardInfo = {
    creditCardId: '',
    customerStripId: ''
  }
  public isCalculating = false;
  public disabledSaveButton = true;
  public comboPayload: any[] = [];
  public cartItemType = CartItemType;
  public orderItemType = -1;
  public selectedPricePortion = {} as PricePersonInfo;
  public mealPrepData: ModifyMealPrep | null = null;
  public isLoaded = false;
  public mealPrepPayload: any[] = [];
  public orderDate = '';
  public orderStatus = 0;
  public tipAdded = false;
  private ngUnsubscribe$ = new Subject();

  constructor(
    private chefService: ChefsService,
    private orderService: OrderService,
    private activatedRoute: ActivatedRoute,
    private alertService: ToastrService,
    private router: Router,
    private spinnerService: SpinnerService,
    private cardService: CardsService,
  ) { }

  ngOnInit(): void {
    this.activatedRoute.params.pipe(takeUntil(this.ngUnsubscribe$)).subscribe((params: any) => {
      if (params && params['orderId']) {
        this.orderId = params['orderId'];
        this.getOrderDetail();
      }
    });
  }

  getOrderDetail(): void {
    this.orderService.GetOrderDetail(this.orderId)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe(res => {
        if (res && res.data) {
          this.genieId = res.data.chefId;
          if (this.genieId) {
            this.GetMinimumOrderValue();
          }
          this.orderData = res.data;
          this.orderDate = this.orderData.scheduleDate;
          this.orderStatus = this.orderData.orderStatusId;
          this.orderItemType = res.data.itemType.find((x: number) => x === this.cartItemType.Dish || x === this.cartItemType.Combo || x === this.cartItemType.MealPrep);
          this.maxCategoryAllowed = this.orderData.maxCategoryAllowed;
          if (this.orderData.tipForGenie != null) {
            this.tipAdded = true;
          }
          if (this.orderData.itemList.length > 0) {
            this.isDishOrdered = true;
          }
          if (this.orderData.comboItemList.length > 0) {
            this.isComboOrdered = true;
            // this.getOrderedComboDetail(this.orderData.comboItemList[0].comboId, this.orderData.chefId, this.orderData.orderId);
          }
          this.orderData.itemList.forEach((item: any) => {
            const findIndex = item.portionPriceList.findIndex((x: any) => x.portion == item.portion);
            item.portionPriceList[findIndex].isOrderPortion = true;
          });
          this.orderData.comboItemList.forEach((item: any) => {
            const comboDishList: any[] = [];
            const findIndex = item.portionPriceJson.findIndex((x: any) => x.portion == item.portionSize);
            item.portionPriceJson[findIndex].isOrderPortion = true;
            this.orderData.comboItemList.categoryCollection?.forEach((category: any) => {
              category.collection.forEach((dish: any) => {
                const model = {
                  DishId: dish.dishId,
                  Id: dish.id,
                  Instruction: dish.instruction,
                  IsExtraDish: dish.isExtraCost,
                  Price: dish.price * dish.protion
                }
                comboDishList.push(model);
              })
            });
            if (this.comboDetail) {
              this.comboDetail = {
                itemId: this.comboDetail.itemId,
                price: this.comboDetail.price,
                portion: this.comboDetail.portion,
                comboItems: comboDishList,
              }
            }
          });
          this.orderData.itemList.map((x: any, index: number) => {
            x.portionPriceJson = x.portionPriceList;
            x.menuItemName = x.itemName;
            x.menuItemId = x.itemId;
            x.cuisineName = x.cusineName;
            x.discountPrice = x.discount;
            x.instructionNote = x.instruction;
            x.imagePath = x.itemImage;
            x.portionSize = x.portion;
          });
          this.purchasedGiftCardAmount = this.orderData.giftItemList.reduce((sum: any, a: any) => sum + a.price, 0);
          const model = {
            genieId: res.data.chefId,
            orderId: res.data.orderId,
          }
          if (this.orderData.mealPrepItemList.length > 0) {
            this.orderData.mealPrepItemList[0].mealPrepPortionPriceJson.map((x: any) => {
              if (x.portion === this.orderData.mealPrepItemList[0].portionSize) {
                x.isOrderPortion = true;
              }
            });
          }
          this.isLoaded = true;
          this.getGenieCombos(model);
          this.getGenieDishes(model);
          this.getServiceStyle();
          this.getExistingOrderPaymentDetails();
        }
      });
  }

  getOrderedComboDetail(comboId: string, genieId: string, orderId: string) {
    this.chefService.getOrderComboDetail(comboId, genieId, orderId).subscribe({
      next: (comboDetail) => {
        this.orderedComboDetail = comboDetail;
      },
    });
  }

  getGenieCombos(payload: any): void {
    this.chefService.getGenieCombos(payload)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe({
        next: specials => {
          this.chefSpecialsList = specials.map(sp => {
            const priceJson = sp.comboPortionPriceJson;
            if (priceJson) {
              sp.comboName = sp.name || '';
              sp.imagePath = sp.bannerImage || '';
            }
            return sp;
          });
          this.isChefSpecialLoaded = true;
        }
      });
  }

  getGenieDishes(payload: any): void {
    this.chefService.getGenieDishes(payload)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe({
        next: ([dishes, totalCount]) => {
          this.totalDishCount = totalCount;
          this.isMenuLoaded = true;
          this.genieMenu = dishes.map(d => {
            d.collection = d.dishCollection;
            d.count = d.perCategoryDishCount;
            d.name = d.categoryName;
            return d;
          });
        }
      });
  }

  getServiceStyle() {
    this.serviceInfo = {
      id: this.orderData.serviceStyleId,
      serviceType: this.orderData.serviceType,
      servicePrice: this.orderData.serviceStylePrice / this.orderData.servicePortion,
      person: this.orderData.servicePortion
    }
  }

  getExistingOrderPaymentDetails() {
    this.orderAmount = this.orderData.orderAmount + this.orderData.serviceStylePrice - this.purchasedGiftCardAmount;
    this.inititalCartVal=this.orderAmount;
    if (this.orderData.couponId != null || this.couponDiscount > 0) {
      this.couponInfo = {
        couponCode: this.orderData.couponCode,
        couponDiscount: this.orderData.couponDiscount,
        couponId: this.orderData.couponId,
      }
      this.couponDiscount = this.orderData.couponDiscount;
    }
    if (this.orderData.giftId != null || this.giftCardDiscount > 0) {
      this.giftInfo = {
        giftCode: this.orderData.giftCode,
        giftCardDiscount: this.orderData.giftCardDiscount,
        giftCardId: this.orderData.giftId,
      }
      this.giftCardDiscount = this.orderData.giftCardDiscount;
    }
    if (this.orderData.cgWallet != null || this.walletDiscount > 0) {
      this.walletInfo = {
        amount: this.orderData.cgWallet || 0,
      }
      this.walletDiscount = this.orderData.cgWallet;
    }
    if (this.orderData.stripCreditCardId != null || this.cardAmount > 0) {
      this.cardInfo = {
        stripeCardId: this.orderData.stripCreditCardId,
        stripeCustomerId: this.orderData.stripCreditCardId,
        cardNo: this.orderData.cardNumber,
        cardAmount: this.orderData.cardPayment,
      }
      this.cardAmount = this.orderData.cardPayment;
    }
  }

  onDishUpdate(dish: any) {
    this.genieMenu?.forEach(x => {
      x.collection.forEach(item => {
        if (item.dishId == dish.dishId) {
          item = dish;
          this.updatedDish = {
            categoryId: x.categoryId,
            categoryName: x.categoryName,
            menuItemId: item.dishId,
            menuItemName: item.dishName,
            portionPriceJson: item.portionPriceList,
            itemTypeId: CartItemType.Dish,
            instructionNote: item.instruction,
          }
        }
      })
    });
    this.genieMenu = [...this.genieMenu];
    const dishExist = this.orderData.itemList?.find((x: any) => x.menuItemId == dish.dishId);
    const dishExistIndex = this.orderData.itemList?.findIndex((x: any) => x.menuItemId == dish.dishId);
    if (dishExist) {
      this.orderData.itemList[dishExistIndex].portionPriceJson = dish.portionPriceList;
      this.orderData.itemList[dishExistIndex].instructionNote = dish.instruction;
      this.orderData.itemList[dishExistIndex].portion = dish.portionPriceList.find((x: any) => x.isOrderPortion).portion;
      this.orderData.itemList[dishExistIndex].portionSize = dish.portionPriceList.find((x: any) => x.isOrderPortion).portion;
      this.orderData.itemList[dishExistIndex].price = dish.portionPriceList.find((x: any) => x.isOrderPortion).price;

      this.orderData.itemList = [...this.orderData.itemList];
    } else {
      this.orderData.itemList = [...this.orderData.itemList, this.updatedDish];
    }
    this.getPaymentCalculation();
  }

  onComboUpdate(combo: UpdatedChefSpecial, type?: string) {
    this.comboDetail = combo;
    this.comboDetail.comboItems.forEach((dish: any) => {
      const indexDish = this.orderData.comboItemList[0].collection.findIndex((x: any) => x.dishId == dish.dishId);
      if (indexDish != -1) {
        this.orderData.comboItemList[0].collection[indexDish].instruction = dish.instruction;
        this.orderData.comboItemList[0].collection[indexDish].isExtraDish = dish.isExtraDish;
        this.orderData.comboItemList[0].collection[indexDish].price = dish.price;

        this.orderData.comboItemList[0].collection = [...this.orderData.comboItemList[0].collection];
      } else {
        const dishModel = {
          dishId: dish.dishId,
          dishName: dish.dishName,
          instruction: dish.instruction,
          isExtraDish: dish.isExtraDish,
          price: dish.price,
          dishCategoryName: dish.dishCategoryName,
          comboCategoryId: dish.comboCategoryId,
        }
        this.orderData.comboItemList[0].collection = [...this.orderData.comboItemList[0].collection, dishModel];
      }
    });
    this.orderData.comboItemList[0].categoryCollection = combo.comboCategoryCollection;
    this.orderData.comboItemList[0].portionSize = this.comboDetail.portion;
    this.orderData.comboItemList[0].price = this.comboDetail.price;
    this.orderData.comboItemList[0].portionPriceJson.forEach((x: any) => {
      if (x.portion === this.comboDetail?.portion) {
        x.isOrderPortion = true;
        x.isCartPortion = true;
      } else {
        x.isOrderPortion = false;
        x.isCartPortion = false;
      }
    });

    this.orderData = deepClone(this.orderData);
    if (type) {
      return
    } else {
      this.getPaymentCalculation();
    }
  }

  onComboPortionUpdate(ev: CustomizeSpecialEvent) {
    this.comboDetail = null;
    this.orderData.comboItemList[0].portionSize = ev.portion;
    this.orderData.comboItemList[0].price = ev.price;
    this.orderData.comboItemList[0].portionPriceJson.forEach((x: any) => {
      if (x.portion == ev.portion) {
        x.isOrderPortion = true;
        x.isCartPortion = true;
      } else {
        x.isOrderPortion = false;
        x.isCartPortion = false;
      }
    });
    this.orderData.comboItemList[0].collection = [...this.orderData.comboItemList[0].collection];

    this.getPaymentCalculation();
  }

  handleCartChanges(changes: SummaryCartActionEvent): void {
    if (changes.type === SummaryCartAction.DELETE_ITEM && changes.itemId) {
      if (this.orderData.itemList.length == 1) {
        this.alertService.warning("You won't be able to delete this dish. Atleast one dish or combo should be in the cart to modify this order.");
        return;
      }
      this.genieMenu.forEach(x => {
        x.collection.forEach(item => {
          if (item.dishId == changes.itemId) {
            item.instruction = '';
            item.isOrderPortion = false;
            const itemFound = item.portionPriceList.find(x => x.isOrderPortion);
            if (itemFound) {
              itemFound.isOrderPortion = false;
            }
          }
        })
      });
      this.orderData.itemList = this.orderData.itemList.filter((x: any) => x.menuItemId != changes.itemId);
      this.getPaymentCalculation();
    }

    if (changes.type === SummaryCartAction.UPDATE_ITEM && changes.itemId) {
      if (this.orderData.itemList.length > 0) {
        const index = this.orderData.itemList.findIndex((x: any) => x.itemId == changes.itemId);
        this.orderData.itemList[index].portionPriceJson.forEach((p: any) => {
          if (p.portion == changes.portion) {
            p.isOrderPortion = true;
          }
          else {
            p.isOrderPortion = false;
          }
        });
        this.genieMenu?.forEach(category => {
          const index = category.collection.findIndex((x: any) => x.dishId == changes.itemId);
          if (index != -1) {
            category.collection[index].portionPriceList.forEach((p: any) => {
              if (p.portion == changes.portion) {
                p.isOrderPortion = true;
              }
              else {
                p.isOrderPortion = false;
              }
            })
          }
        });
        this.genieMenu = [...this.genieMenu];
        this.orderData.itemList = [...this.orderData.itemList];
      }
      if (this.orderData.comboItemList.length > 0) {
        this.selectedPricePortion.portion = changes.portion ? changes.portion : 0;
        this.selectedPricePortion.price = changes.price ? changes.price : 0;
        if (this.comboDetail) {
          this.comboDetail.portion = Number(changes.portion);
          this.comboDetail.price = Number(changes.price);
        }
        this.modifyComboComponent.selectedPricePortion.price = Number(changes.price);
        this.modifyComboComponent.selectedPricePortion.portion = Number(changes.portion);
        this.modifyComboComponent.onUpdatePricePortion()
        // this.orderData.comboItemList[0].portionSize = changes.portion;
        // this.orderData.comboItemList[0].price = changes.price;
        // this.orderData.comboItemList[0].portionPriceJson.forEach((x: any) => {
        //   if (x.portion == changes.portion) {
        //     x.isOrderPortion = true;
        //     x.isCartPortion = true;
        //   }
        //   else {
        //     x.isOrderPortion = false;
        //     x.isCartPortion = false;
        //   }
        // });
        // this.orderData.comboItemList[0].collection = [...this.orderData.comboItemList[0].collection];
        // this.getPaymentCalculation();
      }
    } else if (changes.type === SummaryCartAction.VIEW_MENU) {
      this.router.navigate(['/genie', getFormattedGenieName(this.orderData.chefName), this.orderData.chefId]);
    }
  }

  getPaymentCalculation() {
    this.isCalculating = true;
    this.getExistingOrderPaymentDetails();
    const orderItem: any[] = [];
    if (this.orderData.itemList.length > 0) {
      this.orderData.itemList.forEach((item: any) => {
        const portionPrice = item.portionPriceJson.find((x: any) => x.isOrderPortion == true);
        const model = {
          ItemId: item.menuItemId,
          Portion: portionPrice.portion,
          Price: portionPrice.price,
        }
        orderItem.push(model);
      })
    }

    if (this.orderData.comboItemList.length > 0) {
      const comboDishList: any[] = [];
      const orderCombo = this.orderData.comboItemList[0];
      const orderItemId = this.orderData.comboItemList[0].id;
      if (this.comboDetail != null) {
        this.comboDetail?.comboItems.forEach((item: any) => {
          const model = {
            DishId: item.dishId,
            Id: item.id,
            Instruction: item.instruction,
            IsExtraDish: item.isExtraDish,
            Price: item.price ? item.price : 0
          }
          comboDishList.push(model);
        });
        const model = {
          ItemTypeId: CartItemType.Combo,
          ItemId: this.comboDetail?.itemId,
          Price: this.comboDetail?.price,
          Portion: this.comboDetail?.portion,
          PortionPriceJson: orderCombo.portionPriceJson,
          ComboItems: comboDishList,
          orderItemId: orderItemId,
        }
        orderItem.push(model);
        // this.comboPayload.push(model);
        this.comboPayload = [{ ...model }]
      }
      // else {
      //   const index = this.orderedComboDetail.portionPriceJson.findIndex((x: any) => x.isOrderPortion == true);
      //   this.orderedComboDetail.comboViewCategoriesDto.forEach((category: any) => {
      //     category.comboViewDishesDto.forEach((dish: any) => {
      //       if (dish.isAlreadyInOrder) {
      //         const model = {
      //           DishId: dish.dishId,
      //           Id: dish.comboItemId,
      //           Instruction: dish.instruction,
      //           IsExtraDish: dish.isExtraCost,
      //           Price: dish.price * this.orderData.comboItemList[0].portionSize
      //         }
      //         comboDishList.push(model);
      //       }
      //     });
      //   });
      //   const model = {
      //     ItemId: this.orderedComboDetail?.comboId,
      //     Price: this.orderData.comboItemList[0].price,
      //     Portion: this.orderData.comboItemList[0].portionSize,
      //     orderItemId: orderItemId,
      //     instruction: this.orderData.comboItemList[0].instruction,
      //     ItemTypeId: CartItemType.Combo,
      //     ComboItems: comboDishList,
      //   }
      //   orderItem.push(model);
      //   this.comboPayload.push(model);
      // }
    }

    if (this.orderData.mealPrepItemList && this.orderData.mealPrepItemList.length > 0) {
      this.orderData.mealPrepItemList.forEach((item: any) => {
        const portionPrice = item.mealPrepPortionPriceJson.find((x: any) => x.isOrderPortion == true);
        const model = {
          ItemId: item.itemId,
          Portion: portionPrice.portion,
          Price: portionPrice.price,
        }
        orderItem.push(model);
      })
    }

    if (this.orderData.giftItemList.length > 0) {
      this.orderData.giftItemList.forEach((gift: any) => {
        const model = {
          ItemId: gift.giftId,
          Portion: 1,
          Price: gift.price
        }
        orderItem.push(model);
      })
    }

    const payload = {
      OrderId: this.orderId,
      GiftInfo: this.giftInfo.giftCardDiscount != 0 ? this.giftInfo : null,
      CouponInfo: this.couponInfo.couponDiscount != 0 ? this.couponInfo : null,
      CardPayment: this.orderData.cardPayment,
      IsWalletUse: false,
      OrderItems: orderItem,
    }

    this.orderService.getModifyOrderPaymentCalculation(payload)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe(payment => {
        this.remainingAmount = payment.data.cardAmount;
        this.cardAmount = payment.data.cardAmount;
        this.couponDiscount = payment.data.couponAmount > 0 ? payment.data.couponAmount : this.couponDiscount + payment.data.couponAmount;
        this.giftCardDiscount = payment.data.giftAmount > 0 ? payment.data.giftAmount : this.giftCardDiscount + payment.data.giftAmount;
        this.walletDiscount = payment.data.cgWallet != 0 ? payment.data.cgWallet : this.walletDiscount;
        this.orderAmount = payment.data.orderAmount != 0 ? payment.data.orderAmount - this.purchasedGiftCardAmount : this.orderAmount;
        this.modifiedServiceFee= payment.data.serviceFee;
        this.additionalAmount=payment.data.additionalAmount;
        this.isCalculating = false;
        this.disabledSaveButton = false;
      });
  }

  updateOrder() {
    this.disabledSaveButton = true;
    let orderItemPayload: any[] = [];

    if (this.orderAmount < this.minimumOrderValue) {
      this.disabledSaveButton = false;
      this.alertService.error("Minimum order value should be equal or greater than $" + this.minimumOrderValue);
      return;
    }
    if (this.addNewCardVisible) {
      this.selectedcard = null;
      this.selectCardVisible = true;
      this.disabledSaveButton = false;
      timer(500).subscribe(() => {
        if (this.billingComponentRef) {
          this.billingComponentRef.openCardForm(null);
        }
      });
    }
    if (this.remainingAmount > 0 && (!this.orderData.stripCreditCardId || this.orderData.isCardNotFound || this.orderData.isCardExpired) && !this.selectedcard) {
      this.selectCardVisible = true;
      this.disabledSaveButton = false;
      window.scroll({
        top: 0,
        left: 0,
        behavior: 'smooth'
      });
    } else if (this.remainingAmount < 0 && this.orderData.isCardExpired) {
      this.alertService.error("Your payment source card is expired. Please contact to CookinGenie support.");
      this.disabledSaveButton = false;
      return;
    } else {
      this.spinnerService.showSpinner();
      if (this.orderData.itemList.length > 0) {
        this.orderData.itemList.forEach((item: any) => {
          const portionPrice = item.portionPriceJson.find((x: any) => x.isOrderPortion == true);
          const model = {
            ItemId: item.menuItemId,
            Portion: portionPrice.portion,
            Price: portionPrice.price,
            OrderItemId: item.id ? item.id : EMPTY_GUID,
            Instruction: item.instructionNote,
            ItemTypeId: CartItemType.Dish,
            PortionPriceJson: item.portionPriceJson
          };
          orderItemPayload.push(model);
        })
      }
      if (this.orderData.comboItemList.length > 0) {
        orderItemPayload = [...this.comboPayload];
      }
      if (this.orderData.mealPrepItemList && this.orderData.mealPrepItemList.length > 0) {
        orderItemPayload = [...this.mealPrepPayload];
      }
      this.couponInfo.couponDiscount = this.couponDiscount;
      this.giftInfo.giftCardDiscount = this.giftCardDiscount;
      this.cardInfo.cardAmount = this.cardAmount;
      this.walletInfo.amount = this.walletDiscount;

      const payload = {
        OrderId: this.orderId,
        CardInfo: this.cardInfo.stripeCustomerId ? this.cardInfo : null,
        GiftInfo: this.giftInfo.giftCardDiscount != 0 ? this.giftInfo : null,
        CouponInfo: this.couponInfo.couponDiscount != 0 ? this.couponInfo : null,
        IsWalletUse: false,
        OrderItems: orderItemPayload,
      }
      this.orderService.updateOrderItems(payload)
        .pipe(takeUntil(this.ngUnsubscribe$))
        .subscribe({
          next: (res) => {
            if (res) {
              this.spinnerService.hideSpinner();
              this.alertService.success("Order updated successfully");
              setTimeout(() => {
                this.onBack();
                this.disabledSaveButton = false;
              }, 1000);
            }
          }, error: (err) => {
            this.spinnerService.hideSpinner();
            this.disabledSaveButton = false;
            if (err?.message?.message) {
              this.alertService.error(err.message.message);
              if (err.message.message === INSUFFICIENT_FUNDS) {
                this.selectCardVisible = true;
                this.disabledSaveButton = false;
                window.scroll({
                  top: 0,
                  left: 0,
                  behavior: 'smooth'
                });
              }
            }
          }
        });
    }
  }

  onCardSelection(event: BillingCard): void {
    if (event) {
      // this.selectedcard = event;
      // this.cardInfo.stripeCardId = event.creditCardId;
      // this.cardInfo.stripeCustomerId = event.customerStripId;
      // this.cardInfo.cardNo = event.number;
      // this.addNewCardVisible = false;
      this.spinnerService.hideSpinner();
      this.setSelectedCardInfo(event);
      this.checkCardExpiryForTip(event);
    }
  }

  setSelectedCardInfo(card: BillingCard): void {
    this.selectedcard = card;
    this.cardInfo.stripeCardId = card.creditCardId;
    this.cardInfo.stripeCustomerId = card.customerStripId;
    this.cardInfo.cardNo = card.number;
    this.addNewCardVisible = false;
  }

  resetSelectedCardInfo(): void {
    this.selectedcard = null;
    this.cardInfo = { stripeCardId: '', stripeCustomerId: '', cardNo: '', cardAmount: 0 };
    if (this.billingComponentRef) {
      this.billingComponentRef.cardForm.reset();
      this.billingComponentRef.selectedCardItem = {} as BillingCard;
    }
  }

  checkCardExpiryForTip(card: BillingCard): void {
    const model = {
      expMonth: card.expMonth,
      expYear: card.expYear,
      orderDate: this.orderDate,
      orderStatus: OrderStatusType.upcoming
    }
    this.cardService.getIsCardExpired(model)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe({
        next: (res) => {
          if (res?.data) {
            this.resetSelectedCardInfo();
          }
          this.spinnerService.hideSpinner();
        }, error: (err) => {
          if (err?.message?.message) {
            this.alertService.error(err.message.message);
          }
          this.spinnerService.hideSpinner();
          this.resetSelectedCardInfo();
        }
      });
  }

  getcardList(): void {
    if (this.billingComponentRef) {
      const list: BillingCard[] = this.billingComponentRef.cardCollection;
      if (list.length > 0) {
        const found = list.find((x: any) => x.creditCardId === this.creditCardInfo.creditCardId);
        // this.creditCardInfo.customerStripId = found ? found.customerStripId : list[0].customerStripId;
        this.cardInfo.stripeCardId = found ? found.customerStripId : list[0].customerStripId;
        this.creditCardInfo.customerStripId = found ? found.customerStripId : list[0].customerStripId;
        this.cardInfo.cardNo = found ? found.number : list[0].number;
      } else {
        this.addNewCardVisible = true;
      }
    }
  }

  onBack() {
    this.router.navigate(['/user/orders']);
  }

  onComboChanges(event: boolean): void {
    this.getPaymentCalculation();
  }

  onMealPrepUpdate(mp: ModifyMealPrep): void {
    this.orderData.mealPrepItemList.map((item: ModifyMealPrep) => {
      if (item.itemId === mp.itemId) {
        item.portionSize = mp.portionSize;
        item.price = mp.price;

        const model = {
          ItemId: item.itemId,
          Portion: item.portionSize,
          Price: item.price,
          OrderItemId: item.id ? item.id : EMPTY_GUID,
          ItemTypeId: CartItemType.MealPrep,
          MealPrepPortionPriceJson: item.mealPrepPortionPriceJson
        };
        this.mealPrepPayload = [{ ...model }];
      }
    });
    this.orderData = deepClone(this.orderData);


    this.getPaymentCalculation();
  }

  ngOnDestroy(): void {
    this.ngUnsubscribe$.next(true);
    this.ngUnsubscribe$.complete();
  }

  GetMinimumOrderValue() {
    this.orderService
      .GetMinimumOrderValue(this.genieId)
      .subscribe((result) => {
        this.minimumOrderValue = result?.data;
      });
  }
}
