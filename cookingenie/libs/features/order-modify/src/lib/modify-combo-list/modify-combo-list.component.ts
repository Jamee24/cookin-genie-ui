import { Component, ElementRef, EventEmitter, HostBinding, Input, OnInit, Output, Renderer2, ViewChild } from '@angular/core';
import { AddDishEvent } from '@cookingenie/card';
import { AddToCartItem, ChefSpecialDetail, CustomizeSpecialEvent, EMPTY_GUID, MenuService, SlideInOutAnimation, ChefSpecial, IComboCategoryCollection, IComboCategoryCollectionDishCollection, ComboDishItem } from '@cookingenie/utility';
import { Router } from '@angular/router';
import { ToastrService } from '@cookingenie/toastr';
import { DialogComponent } from '@cookingenie/dialog';

@Component({
  selector: 'cg-modify-combo-list',
  templateUrl: './modify-combo-list.component.html',
  styleUrls: ['./modify-combo-list.component.scss'],
  animations: [SlideInOutAnimation]
})
export class ModifyComboListComponent {

  @ViewChild('chefSpecialSetion') chefSpecialSetion!: ElementRef<HTMLDivElement>;
  @ViewChild('chefCard') chefCard!: ElementRef<HTMLDivElement>;
  @ViewChild('cardContainer') cardContainer!: ElementRef<HTMLDivElement>;
  @ViewChild('DeleteConfirmationModal') DeleteConfirmationModal!: DialogComponent;
  @Input() isLoaded = false;
  @Input() showChefInfo = true;
  @Input() orderId = EMPTY_GUID;
  @Input() genieId = '';
  @Input() comboId = '';
  @Input() isDishOrdered = false;
  // @Input() chefSpecialsList: any[] = [];
  // @Input() set chefSpecialsList(list: ChefSpecial[] | null) {
  //   this._specialsList = list || [];
  //   const listSize = this._specialsList.length;
  //   this.maxWidth = (480 * listSize) + (24 * (listSize - 1)) - 1110;
  // };
  @Input() set chefSpecialsList(list: ChefSpecial[] | null) {
    this._specialsList = list || [];
    const listSize = this._specialsList.length;
    this.maxContainerWidth = 480 * listSize + 24 * (listSize - 1);
    this.isHide = !listSize;
  }
  @Output() emitModifyCombo = new EventEmitter();
  @Output() emitComboPortionChange = new EventEmitter<CustomizeSpecialEvent>();
  public currentPage = 0;
  public pageSize = 2;
  public maxWidth = 0;
  public maxContainerWidth = 0;
  public courseWithNoDish = '';
  public comboDetail: ChefSpecialDetail | null = null;
  _specialsList: any[] = [];
  public showChefSpecialDrawer = false;
  comboPayload!: AddToCartItem;
  containerWidth = 0;
  @HostBinding('class.tw-hidden') isHide = false;
  public isChefCardDisableButton = false;
  public tempComboDishItemList: ComboDishItem[] = [];
  public tempSelectedPortion = 0;
  public tempSelectedPrice = 0;

  constructor(
    private renderer: Renderer2,
    private router: Router,
    private menuService: MenuService,
    private alertService: ToastrService
  ) { }

  get getSection() {
    return this.chefSpecialSetion?.nativeElement?.clientWidth;
  }

  get getChefCardElem() {
    return this.chefCard?.nativeElement?.clientWidth;
  }

  // ngOnInit(): void {
  //   this.getComboView();
  // }

  // getComboView(): void {
  //   this.menuService.getOrderComboDetail(this.comboId, this.genieId, this.orderId).subscribe({
  //     next: comboDetail => {
  //       this.comboDetail = comboDetail;
  //     }
  //   })
  // }

  addToCart(ev: AddDishEvent, combo: ChefSpecial): void {
    if (this.isDishOrdered) {
      this.alertService.warning("You cannot add Chef Specials as you have added À la carte items to the order. Please reach out to us at Support@cookingenie.com for any queries.");
      return;
    }
    if (combo.comboId != this._specialsList.find((x: any) => x.isOrderPortion == true).comboId) {
      this.alertService.warning("You can only add one chef special in an order.");
      return;
    }
    if (ev.type === 'update_portion' && ev.selectedPrice) {
      this.tempSelectedPortion = ev.selectedPrice.portion;
      this.tempSelectedPrice = ev.selectedPrice.price;
      this.emitComboPortionChange.emit({
        type: ev.type,
        comboId: combo.comboId,
        portion: ev.selectedPrice.portion,
        price: ev.selectedPrice.price,
      });
    }
    if (ev.type === 'update' && ev.selectedPrice) {
      this.menuService.getOrderComboDetail(combo.comboId, combo.genieId, this.orderId).subscribe({
        next: comboDetail => {
          this.comboDetail = comboDetail;
          // if (ev.selectedPrice?.portion) {
          //   this.comboDetail.portionSize = ev.selectedPrice.portion;
          // }
          // if (ev.selectedPrice?.price) {
          //   this.comboDetail.price = ev.selectedPrice?.price;
          // }
          if (this.tempSelectedPortion) {
            this.comboDetail.portionSize = this.tempSelectedPortion;
          } else {
            if (ev.selectedPrice?.portion) {
              this.comboDetail.portionSize = ev.selectedPrice.portion;
            }
          }
          if (this.tempSelectedPrice) {
            this.comboDetail.price = this.tempSelectedPrice;
          } else {
            if (ev.selectedPrice?.price) {
              this.comboDetail.price = ev.selectedPrice?.price;
            }
          }
          if (this.comboDetail) {
            this.showChefSpecialDrawer = true;
          }
          if (this.tempComboDishItemList && this.tempComboDishItemList.length > 0) {
            this.comboDetail?.comboViewCategoriesDto.forEach(cat => {
              const filtersItems = this.tempComboDishItemList.filter(x => x.comboCategoryId === cat.comboCateogryId);
              cat.comboViewDishesDto.map(x => x.isAlreadyInOrder = false);
              if (filtersItems) {
                filtersItems.forEach(dish => {
                  cat.comboViewDishesDto.map(x => {
                    if (x.dishId === dish.dishId) {
                      x.isAlreadyInOrder = true;
                      x.instruction = dish.instruction;
                    }
                  });
                })
              }
            });
            // this.tempComboDishItemList.forEach(dish => {
            //   const idx = this.comboDetail?.comboViewCategoriesDto.findIndex(x => x.comboCateogryId === dish.comboCategoryId);
            //   if (idx !== undefined && idx !== -1) {
            //     this.comboDetail?.comboViewCategoriesDto[idx].comboViewDishesDto.map(x => {
            //       if (x.dishId === dish.dishId) {
            //         x.isAlreadyInOrder = true;
            //         x.instruction = dish.instruction;
            //       }
            //       else {
            //         x.isAlreadyInOrder = x.isAlreadyInOrder ? x.isAlreadyInOrder : false;
            //       }
            //     })
            //   }
            // });
          }
        }
      });

    }

    //if ((ev.type === 'add' || ev.type === 'update') && ev.selectedPrice) {
    //  if (this.showChefInfo) {
    //    this.router.navigate([
    //      '/explore',
    //      'chef',
    //      combo.genieId,
    //      'combo',
    //      combo.comboId,
    //      ev.selectedPrice.portion,
    //      ev.selectedPrice.price,
    //    ]);
    //  } else {
    //    this.customizeSpecial.emit({
    //      type: ev.type,
    //      comboId: combo.comboId,
    //      portion: ev.selectedPrice.portion,
    //      price: ev.selectedPrice.price,
    //    });
    //  }
    //} else if (ev.type === 'update_portion' && ev.selectedPrice) {
    //  this.customizeSpecial.emit({
    //    type: ev.type,
    //    comboId: combo.comboId,
    //    portion: ev.selectedPrice.portion,
    //    price: ev.selectedPrice.price,
    //  });
    //} else if (ev.type === 'update_instruction' && ev.instruction) {
    //  this.customizeSpecial.emit({
    //    type: ev.type,
    //    comboId: combo.comboId,
    //    instruction: ev.instruction,
    //  });
    //}
  }

  addUpdateComboToCart(combo: any) {
    this.comboPayload = combo;
    if (combo.courseWithNoDish != '') {
      this.courseWithNoDish = combo.courseWithNoDish ? combo.courseWithNoDish : '';
      this.DeleteConfirmationModal.openModal();
    } else {
      this.onConfirmAddCombo();
    }
  }

  onConfirmAddCombo() {
    this.DeleteConfirmationModal.closeModal();
    const comboCategoryData: IComboCategoryCollection[] = [];
    const comboDishList: any[] = [];
    if (this.comboPayload != null) {
      this.comboPayload.cartComboItemEditDetail?.forEach((dish: any) => {
        this.comboDetail?.comboViewCategoriesDto.forEach((category: any) => {
          // const categoryCollectionItem = {
          //   comboId: this.comboDetail?.comboId,
          //   categoryId: category.categoryId,
          //   categoryName: category.courseName,
          //   comboCategoryId: category.comboCategoryId,
          //   collection: [] as IComboCategoryCollectionDishCollection[],
          // }
          category.comboViewDishesDto.forEach((comboDish: any) => {
            if (comboDish.dishId == dish.itemId) {
              comboDish.instruction = dish.instruction;
              comboDish.isExtraCost = dish.isExtraDish;
              comboDish.price = dish.price;
              comboDish.isAlreadyInOrder = true;
              const dishModel = {
                id: comboDish.comboItemId ? comboDish.comboItemId : EMPTY_GUID,
                dishId: comboDish.dishId,
                dishName: comboDish.dishName,
                dishCategoryName: category.courseName,
                comboCategoryId: comboDish.comboCategoryId,
                price: comboDish.price ? comboDish.price : 0,
                isExtraDish: comboDish.isExtraCost,
                instruction: comboDish.instruction,
              }
              // comboCategoryData.push(categoryCollectionItem);
              // categoryCollectionItem.comboCategoryId = comboDish.comboCategoryId;
              // categoryCollectionItem.collection.push(dishModel);

              const idx = comboCategoryData.findIndex(x => x.comboCategoryId === comboDish.comboCategoryId);
              if (idx !== -1) {
                comboCategoryData[idx].comboId = this.comboDetail?.comboId;
                comboCategoryData[idx].categoryId = category.categoryId;
                comboCategoryData[idx].categoryName = category.courseName;
                comboCategoryData[idx].comboCategoryId = comboDish.comboCategoryId;
                comboCategoryData[idx].collection.push(dishModel);
              } else {
                const categoryCollectionItem: IComboCategoryCollection = {
                  comboId: this.comboDetail?.comboId,
                  categoryId: category.categoryId,
                  categoryName: category.courseName,
                  comboCategoryId: comboDish.comboCategoryId,
                  collection: [dishModel]
                }
                comboCategoryData.push(categoryCollectionItem)
              }
              comboDishList.push(dishModel);
            }
            // else {
            //   if (comboDish.isAlreadyInOrder) {
            //     const dishExists = this.comboPayload.cartComboItemEditDetail?.find((x: any) => x.itemId == comboDish.Id);
            //     if (!dishExists) {
            //       comboDish.isAlreadyInOrder = false;
            //       comboDish.instruction = null;
            //       comboDish.isExtraCost = false;
            //       comboDish.price = 0;
            //     }
            //   }
            // }
          });
        })
      });
      this.comboDetail?.portionPriceJson.forEach((p: any) => {
        if (p.portion == this.comboPayload.portionSize) {
          p.isOrderPortion = true;
          p.isCartPortion = true;
        } else {
          p.isOrderPortion = false;
          p.isCartPortion = false;
        }
      });
      if (this._specialsList) {
        const findComboIndex = this._specialsList.findIndex(j => j.comboId === this.comboPayload.itemId);
        this._specialsList[findComboIndex].comboPriceJson.forEach((p: any) => {
          if (p.portion == this.comboPayload.portionSize) {
            p.isOrderPortion = true;
            p.isCartPortion = true;
          } else {
            p.isOrderPortion = false;
            p.isCartPortion = false;
          }
        });
      }
      if (this.comboDetail) {
        this.comboDetail.portionSize = this.comboPayload.portionSize;
        this.comboDetail.price = this.comboPayload.price ? this.comboPayload.price : 0;
      }
      const comboModel = {
        itemId: this.comboPayload.itemId,
        portion: this.comboPayload.portionSize,
        price: this.comboPayload.price,
        comboItems: comboDishList,
        comboCategoryCollection: comboCategoryData
      }
      this.emitModifyCombo.emit(comboModel);
      this.tempComboDishItemList = comboDishList;
      this.tempSelectedPortion = this.comboPayload.portionSize;
      this.closeDrawer();
    }
  }

  onComboChanges(event: boolean): void {
    this.onConfirmAddCombo();
  }

  // onConfirmAddCombo() {
  //   this.DeleteConfirmationModal.closeModal();
  //   const comboDishList: any[] = [];
  //   if (this.comboPayload != null) {
  //     this.comboPayload.cartComboItemEditDetail?.forEach((dish: any) => {
  //       this.comboDetail?.comboViewCategoriesDto.forEach((category: any) => {
  //         category.comboViewDishesDto.forEach((comboDish: any) => {
  //           if (comboDish.dishId == dish.itemId) {
  //             comboDish.instruction = dish.instruction;
  //             comboDish.isExtraCost = dish.isExtraDish;
  //             comboDish.price = dish.price;
  //             comboDish.isAlreadyInOrder = true;

  //             const dishModel = {
  //               dishId: comboDish.dishId,
  //               id: comboDish.comboItemId ? comboDish.comboItemId : EMPTY_GUID,
  //               instruction: comboDish.instruction,
  //               isExtraDish: comboDish.isExtraCost,
  //               price: comboDish.price ? comboDish.price : 0,
  //               dishName: comboDish.dishName,
  //               comboCategoryId: comboDish.comboCategoryId,
  //             }
  //             comboDishList.push(dishModel);
  //           } else {
  //             if (comboDish.isAlreadyInOrder) {
  //               const dishExists = this.comboPayload.cartComboItemEditDetail?.find((x: any) => x.itemId == comboDish.Id);
  //               if (!dishExists) {
  //                 comboDish.isAlreadyInOrder = false;
  //                 comboDish.instruction = null;
  //                 comboDish.isExtraCost = false;
  //                 comboDish.price = 0;
  //               }
  //             }

  //           }
  //         })
  //       })
  //     });
  //     this.comboDetail?.portionPriceJson.forEach((p: any) => {
  //       if (p.portion == this.comboPayload.portionSize) {
  //         p.isOrderPortion = true;
  //         p.isCartPortion = true;
  //       } else {
  //         p.isOrderPortion = false;
  //         p.isCartPortion = false;
  //       }
  //     });
  //     if (this._specialsList) {
  //       const findComboIndex = this._specialsList.findIndex(j => j.comboId === this.comboPayload.itemId);
  //       this._specialsList[findComboIndex].comboPriceJson.forEach((p: any) => {
  //         if (p.portion == this.comboPayload.portionSize) {
  //           p.isOrderPortion = true;
  //           p.isCartPortion = true;
  //         } else {
  //           p.isOrderPortion = false;
  //           p.isCartPortion = false;
  //         }
  //       });
  //     }
  //     if (this.comboDetail) {
  //       this.comboDetail.portionSize = this.comboPayload.portionSize;
  //       this.comboDetail.price = this.comboPayload.price ? this.comboPayload.price : 0;
  //     }
  //     const comboModel = {
  //       ItemId: this.comboPayload.itemId,
  //       Portion: this.comboPayload.portionSize,
  //       Price: this.comboPayload.price,
  //       ComboItems: comboDishList
  //     }
  //     this.emitModifyCombo.emit(comboModel);
  //     this.closeDrawer();
  //   }
  // }

  closeDrawer(): void {
    this.showChefSpecialDrawer = false;
    this.comboDetail = null;
  }

  changePage(direction: 'prev' | 'next'): void {
    // this.containerWidth = this.getChefCardElem + 24;
    // if (direction === 'prev') {
    //   this.currentPage--;
    // } else {
    //   this.currentPage++;
    // }
    // const offset = (1008 * this.currentPage) > this.maxWidth ? this.maxWidth : 1008 * this.currentPage;
    // this.renderer.setStyle(this.cardContainer.nativeElement, 'transform', `translateX(-${offset}px)`);

    this.maxWidth = this.maxContainerWidth - this.getSection;
    this.containerWidth = this.getChefCardElem + 24;
    if (direction === 'prev') {
      this.currentPage--;
    } else {
      this.currentPage++;
    }

    const offset =
      this.containerWidth * this.currentPage > this.maxWidth
        ? this.maxWidth
        : this.containerWidth * this.currentPage;

    this.renderer.setStyle(
      this.cardContainer.nativeElement,
      'transform',
      `translateX(-${offset}px)`
    );
  }
}
