import { Component, EventEmitter, Input, OnDestroy, OnInit, Output, ViewChild } from '@angular/core';
import { AddDishEvent, CustomizeChefSpecialCardComponent } from '@cookingenie/card';
import { AddToCartComboItems, AddToCartItem, CartComboItem, ChefSpecialDetail, EMPTY_GUID, IComboCategoryCollection, MenuService, PricePersonInfo } from '@cookingenie/utility';
import { Subject, debounceTime, takeUntil } from 'rxjs';

@Component({
  selector: 'cg-modify-combo',
  templateUrl: './modify-combo.component.html',
  styleUrls: ['./modify-combo.component.scss'],
})
export class ModifyComboComponent implements OnInit, OnDestroy {

  @ViewChild('customizeChefSpecialCard') customizeChefSpecialCard!: CustomizeChefSpecialCardComponent;
  @Input() isLoaded = false;
  @Input() comboId = '';
  @Input() genieId = '';
  @Input() orderId = '';
  @Input() comboList: CartComboItem | null = null;
  @Input() selectedPricePortion = {} as PricePersonInfo;
  @Input() selectedPrice = 0;
  @Input() selectedPortion = 0;
  @Output() emitModifyCombo = new EventEmitter();
  @Output() emitInitilizeComboPayload = new EventEmitter();

  public comboDetail: ChefSpecialDetail | null = null;
  private comboPayload!: AddToCartItem;
  private handleChangedSubject = new Subject<string>();
  private readonly debounceTimeMs = 800;
  private ngUnsubscribe$ = new Subject();

  constructor(
    private menuService: MenuService,
  ) { }

  ngOnInit(): void {
    this.getComboView();
    this.handleChangedSubject.pipe(debounceTime(this.debounceTimeMs)).subscribe((value) => {
      this.onConfirmAddCombo(value)
    });
  }

  /*ngOnChanges(changes: SimpleChanges): void {
    if (this.selectedPrice && this.selectedPortion && this.comboDetail) {
      // this.comboDetail.portionSize = this.selectedPortion;
      // this.comboDetail.price = this.selectedPrice;
      // this.selectedPricePortion.price = this.selectedPrice;
      // this.selectedPricePortion.portion = this.selectedPortion;
      if (this.customizeChefSpecialCard) {
        // this.customizeChefSpecialCard.onPriceSelectionChange(this.selectedPricePortion);
        // this.customizeChefSpecialCard.selectedPrice.portion = this.selectedPortion;
        // this.customizeChefSpecialCard.selectedPrice.price = this.selectedPrice;
      }
    }
  }*/

  getComboView(): void {
    this.menuService.getOrderComboDetail(this.comboId, this.genieId, this.orderId)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe({
        next: comboDetail => {
          this.comboDetail = comboDetail;
          if (this.comboList) {
            this.comboDetail.portionSize = this.comboList.portionSize;
            this.comboDetail.price = this.comboList.price;
          }
          setTimeout(() => {
            if (this.customizeChefSpecialCard) {
              this.customizeChefSpecialCard.onAddUpdateCombo('initialize')
            }
          }, 1000);
        }
      });
  }

  addUpdateComboToCart(comboPayload: AddToCartComboItems) {
    this.comboPayload = comboPayload.payload;
    this.handleChangedSubject.next(comboPayload.type)
    // this.onConfirmAddCombo(comboPayload.type);
  }

  onConfirmAddCombo(type?: string) {
    const comboCategoryData: IComboCategoryCollection[] = [];
    const comboDishList: any[] = [];
    if (this.comboPayload != null) {
      this.comboPayload.cartComboItemEditDetail?.forEach((dish: any) => {
        this.comboDetail?.comboViewCategoriesDto.forEach((category: any) => {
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
      if (type === 'initialize') {
        this.emitInitilizeComboPayload.emit(comboModel);
        return;
      } else {
        this.emitModifyCombo.emit(comboModel);
      }
      // this.tempComboDishItemList = comboDishList;
      // this.tempSelectedPortion = this.comboPayload.portionSize;
      // this.closeDrawer();
    }
  }

  onUpdatePricePortion(): void {
    if (this.customizeChefSpecialCard && this.comboDetail) {
      this.customizeChefSpecialCard.onPriceSelectionChange(this.selectedPricePortion);
      this.customizeChefSpecialCard.onAddUpdateCombo()
    }
  }

  updateInstruction(ev: AddDishEvent): void {
    if (ev.type === 'update_instruction' && ev.itemId) {
      this.comboPayload.cartComboItemEditDetail?.map(x => {
        if (x.itemId === ev.itemId) {
          x.instruction = ev.instruction
        }
      });
      this.handleChangedSubject.next('')
    }
  }

  ngOnDestroy(): void {
    this.ngUnsubscribe$.next(true);
    this.handleChangedSubject.complete();
    this.ngUnsubscribe$.complete();
  }

}
