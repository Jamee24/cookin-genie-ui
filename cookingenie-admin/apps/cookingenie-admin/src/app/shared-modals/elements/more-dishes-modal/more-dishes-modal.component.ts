import {
  Component,
  Input,
  OnInit,
  OnDestroy,
  Output,
  EventEmitter,
  ViewChild,
  ChangeDetectorRef,
  ElementRef,
} from '@angular/core';
import { Guid } from 'guid-typescript';
import { ToastrService } from 'ngx-toastr';
import { combineLatest, Subject, takeUntil } from 'rxjs';
import Swal from 'sweetalert2';
import { SlickCarouselComponent } from 'ngx-slick-carousel';
import { ManageOrderService, SlideUpAnimation, IDishModel, MenuType } from '@cookingenie/utility';

@Component({
  selector: 'app-more-dishes-modal',
  templateUrl: './more-dishes-modal.component.html',
  styleUrls: ['./more-dishes-modal.component.scss'],
  animations: [SlideUpAnimation],
})
export class MoreDishesModalComponent implements OnInit, OnDestroy {
  @ViewChild('moreDishesWrapper') moreDishesWrapper!: ElementRef;
  @ViewChild('slickModal') slickModal!: SlickCarouselComponent;
  @Input() data: any;
  @Input() detectScroll: boolean = false;
  @Output() emitGoBack = new EventEmitter();
  @Output() hidengenieinfo = new EventEmitter<any>();
  @Output() showgenieinfo = new EventEmitter();
  public menuCollection = [];
  public menuOrignalCollection = [];
  public filterModel: any = {};
  public searchTextModel = '';
  public dishModel = {} as IDishModel;
  public isMobileView = false;
  public activeCategory = 'all';
  public filterMetadata = { count: 0 };
  private ngUnsubscribe$ = new Subject();
  public selectedCombo = null;
  public isCartUpdated = false;
  isMoreCombos: boolean = false;
  slideConfig = {
    slidesToShow: 1,
    slidesToScroll: 1,
    dots: false,
    arrows: false,
    infinite: false,
    variableWidth: true,
    prevArrow: '<a class="slickNavPrev"><em class="icon-arrow-prev"></em></a>',
    nextArrow: '<a class="slickNavNext"><em class="icon-arrow-next"></em></a>',
  };
  isMealPrepAddDisabled = false;
  public allComboCollection: any[] = [];
  public allDishesCollection: any[] = [];
  public allMealPrepCollection: any[] = [];
  public menuType = MenuType;
  public hasShowMenuType = this.menuType.chefSpecial;

  constructor(
    private foodDetailService: ManageOrderService,
    private alertService: ToastrService,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit(): void {
    this.isMobileView = false;
    const apiCall1$ = this.getAllDishes();
    const apiCall2$ = this.getAllChefSpecial();
    const apiCall3$ = this.getAllMealPrep();

    combineLatest([apiCall1$, apiCall2$, apiCall3$])
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((combinedData) => {
        this.setAllDishes(combinedData[0]);
        this.setAllChefSpecial(combinedData[1]);
        this.setAllMealPrep(combinedData[2]);
        let num = this.menuType.chefSpecial;
        if (combinedData[1].data.length) {
          num = this.menuType.chefSpecial;
        } else if (combinedData[0].data.length) {
          num = this.menuType.aLaCarte;
        } else {
          num = this.menuType.mealPrep;
        }
        this.setActiveTab(num);
      });
  }

  get getCategoryNames() {
    if (this.menuOrignalCollection && this.menuOrignalCollection.length > 0) {
      const cusBask = this.menuOrignalCollection.reduce((mArray: any, val: any) => {
        const duplCate = mArray.indexOf(val.categoryName);
        if (duplCate === -1) {
          mArray.push(val.categoryName);
        }
        return mArray;
      }, []);
      return cusBask;
    } else {
      return [];
    }
  }

  handleShowMenuType(type: number): void {
    this.hasShowMenuType = type;
    const container = document.getElementById('editOrderAsideLayoutWrap');
    container?.scroll({ top: 0, behavior: 'smooth' });
    this.searchTextModel = ''
    this.filterMetadata.count = 0;
  }

  setActiveTab(type: number): void {
    this.hasShowMenuType = type;
  }

  getAllChefSpecial() {
    const model={
      GenieId: this.data.chefId,
      OrderId: this.data.orderId
    }
    return this.foodDetailService.getChefSpecialByGenieId(model)
    // .pipe(takeUntil(this.ngUnsubscribe$))
    // .subscribe((res) => {
    //   if (res) {
    //     this.allComboCollection = res.data;
    //     if (this.data && this.data.comboItemList) {
    //       this.allComboCollection.forEach((dishItem: any, i: any) => {
    //         this.data.comboItemList.forEach((item: any) => {
    //           if (dishItem.dishId == item.comboId) {
    //             dishItem.showPortion = item.portionSize;
    //             dishItem.showPrice = item.price;
    //             dishItem.isSelected = item && item.price > 0 ? true : false;
    //             dishItem.selectedCartPortion = item.portionSize;
    //             dishItem.selectedCartPrice = item.price;
    //           }
    //         });
    //       });
    //     }
    //   }
    // });
  }
  setAllChefSpecial(res: any): void {
    if (res) {
      this.allComboCollection = res.data;
      if (this.data && this.data.comboItemList) {
        this.allComboCollection.forEach((dishItem: any, i: any) => {
          this.data.comboItemList.forEach((item: any) => {
            if (dishItem.dishId == item.comboId) {
              dishItem.showPortion = item.portionSize;
              dishItem.showPrice = item.price;
              dishItem.isSelected = item && item.price > 0 ? true : false;
              dishItem.selectedCartPortion = item.portionSize;
              dishItem.selectedCartPrice = item.price;
            }
          });
        });
      }
    }
  }

  getAllDishes() {
    const model={
      GenieId: this.data.chefId,
      OrderId: this.data.orderId
    }
    return this.foodDetailService.getDishesByGenieId(model)
    // .pipe(takeUntil(this.ngUnsubscribe$))
    // .subscribe((res) => {
    //   if (res) {
    //     this.allDishesCollection = res.data;
    //     if (this.data) {
    //       this.allDishesCollection.forEach((dishItem: any, i: any) => {
    //         this.data.itemList.forEach((item: any) => {
    //           if (dishItem.dishId == item.itemId) {
    //             dishItem.showPortion = item.portion;
    //             dishItem.showPrice = item.price;
    //             dishItem.isSelected = item && item.price > 0 ? true : false;
    //             dishItem.selectedCartPortion = item.portion;
    //             dishItem.selectedCartPrice = item.price;
    //           }
    //         });
    //       });
    //     }
    //   }
    // });
  }
  setAllDishes(res: any): void {
    if (res) {
      this.allDishesCollection = res.data;
      if (this.data) {
        this.allDishesCollection.forEach((dishItem: any, i: any) => {
          this.data.itemList.forEach((item: any) => {
            if (dishItem.dishId == item.itemId) {
              dishItem.showPortion = item.portion;
              dishItem.showPrice = item.price;
              dishItem.isSelected = item && item.price > 0 ? true : false;
              dishItem.selectedCartPortion = item.portion;
              dishItem.selectedCartPrice = item.price;
            }
          });
        });
      }
    }
  }

  getAllMealPrep() {
    const model={
      GenieId: this.data.chefId,
      OrderId: this.data.orderId
    }
    return this.foodDetailService.getAllMealPrepByGenieId(model)
    // .pipe(takeUntil(this.ngUnsubscribe$))
    // .subscribe((res) => {
    //   if (res) {
    //     this.allMealPrepCollection = res.data;
    //     if (this.data && this.data.mealPrepItemList) {
    //       this.allMealPrepCollection.forEach((dishItem: any, i: any) => {
    //         this.data.mealPrepItemList.forEach((item: any) => {
    //           if (dishItem.dishId == item.itemId) {
    //             dishItem.showPortion = item.portionSize;
    //             dishItem.showPrice = item.price;
    //             dishItem.isSelected = item && item.price > 0 ? true : false;
    //             dishItem.selectedCartPortion = item.portionSize;
    //             dishItem.selectedCartPrice = item.price;
    //           }
    //         });
    //         if (dishItem.categoryName == 'MealPrep') {
    //           dishItem.isMealPrep = true;
    //         }
    //       });
    //     }
    //     if (this.allMealPrepCollection && this.allMealPrepCollection.length > 0) {
    //       const isSelected = this.allMealPrepCollection.filter((x) => x.isSelected && x.categoryName == 'MealPrep');
    //       if (isSelected.length > 0) this.isMealPrepAddDisabled = true;
    //     }
    //   }
    // });
  }
  setAllMealPrep(res: any): void {
    if (res) {
      this.allMealPrepCollection = res.data;
      if (this.data && this.data.mealPrepItemList) {
        this.allMealPrepCollection.forEach((dishItem: any, i: any) => {
          this.data.mealPrepItemList.forEach((item: any) => {
            if (dishItem.dishId == item.itemId) {
              dishItem.showPortion = item.portionSize;
              dishItem.showPrice = item.price;
              dishItem.isSelected = item && item.price > 0 ? true : false;
              dishItem.selectedCartPortion = item.portionSize;
              dishItem.selectedCartPrice = item.price;
            }
          });
          if (dishItem.categoryName == 'MealPrep') {
            dishItem.isMealPrep = true;
          }
        });
      }
      if (this.allMealPrepCollection && this.allMealPrepCollection.length > 0) {
        const isSelected = this.allMealPrepCollection.filter((x) => x.isSelected && x.categoryName == 'MealPrep');
        if (isSelected.length > 0) this.isMealPrepAddDisabled = true;
      }
    }
  }

  addMenuItem(
    item: any,
    price: number,
    portionSize: number,
    categorySequence: number
  ): void {
    this.dishModel = {
      cusineName: item.cusine,
      discount: 0,
      id: Guid.EMPTY,
      ingretiant: item.ingredients,
      instruction: null,
      itemId: item.id,
      itemImage: item.imagePath,
      itemName: item.name,
      portion: portionSize,
      price: price,
      portionPriceList: item.portionPriceJson,
      rawMaterial: null,
      categoryName: item.categoryName,
      categorySequence: categorySequence,
    };
    if (item.categoryName != 'MealPrep') {
      if (this.data.itemList) {
        const notExist = this.data.itemList.some(
          (e) => e.itemId == item.dishId
        );
        const findIndex = this.data.itemList.findIndex(
          (e) => e.itemId == item.id
        );
        if (!notExist) {
          this.data.itemList.push(this.dishModel);
          this.isCartUpdated = true;
          item.price = price;
          item.portion = portionSize;
          item.isSelected = true;
          this.alertService.success(
            `${item.dishName} is added in your edit order cart.`
          );
        } else {
          const isPortionExist = this.data.itemList.some(
            (e) => e.portion == portionSize && e.itemId == item.id
          );
          if (isPortionExist) {
            Swal.fire({
              text: `${item.name} already exist in your cart`,
              icon: 'warning',
              confirmButtonColor: '#444F34',
              allowOutsideClick: false,
              allowEscapeKey: false,
            }).then((result) => {
              return;
            });
          } else {
            this.data.itemList[findIndex].price = price;
            this.data.itemList[findIndex].portion = portionSize;
            this.isCartUpdated = true;
            item.price = price;
            item.portion = portionSize;
            item.isSelected = true;
            this.alertService.success(
              `Portion size updated on ${item.name} dish in your edit order cart.`
            );
          }
        }
      }
    } else {
      if (this.data.mealPrepItemList) {
        const notExist = this.data.mealPrepItemList.some(
          (e) => e.itemId == item.dishId
        );
        const findIndex = this.data.mealPrepItemList.findIndex(
          (e) => e.itemId == item.id
        );
        if (!notExist) {
          if (this.data.mealPrepItemList.length >= 1) {
            Swal.fire({
              text: `You cannot add more than one meal prep in a order.`,
              icon: 'warning',
              confirmButtonColor: '#444F34',
              allowOutsideClick: false,
              allowEscapeKey: false,
            }).then((result) => {
              return;
            });
          } else {
            const {portionPriceList : mealPrepPortionPriceJson, portion: portionSize, ...rest } = this.dishModel;
            const updatedDishModel = {mealPrepPortionPriceJson, portionSize, ...rest};
            this.data.mealPrepItemList.push(updatedDishModel);
            this.isCartUpdated = true;
            item.price = price;
            item.portion = portionSize;
            item.isSelected = true;
            this.alertService.success(
              `${item.dishName} is added in your edit order cart.`
            );
          }
        } else {
          const isPortionExist = this.data.mealPrepItemList.some(
            (e) => e.portionSize == portionSize && e.itemId == item.id
          );
          if (isPortionExist) {
            Swal.fire({
              text: `${item.name} already exist in your cart`,
              icon: 'warning',
              confirmButtonColor: '#444F34',
              allowOutsideClick: false,
              allowEscapeKey: false,
            }).then((result) => {
              return;
            });
          } else {
            this.data.mealPrepItemList[findIndex].price = price;
            this.data.mealPrepItemList[findIndex].portionSize = portionSize;
            this.isCartUpdated = true;
            item.price = price;
            item.portion = portionSize;
            item.isSelected = true;
            this.alertService.success(
              `Portion size updated on ${item.name} dish in your edit order cart.`
            );
          }
        }
      }
    }
    item.selectedCartPortion = portionSize;
    item.selectedCartPrice = price;
  }

  removeMenuItem(item: any): void {
    if (item.categoryName != 'MealPrep') {
      let index = this.data.itemList.findIndex((x) => x.itemId == item.dishId);
      if (index > -1) {
        Swal.fire({
          title: 'Delete Dish',
          text: 'Are you sure you want to remove this dish?',
          icon: 'warning',
          showCancelButton: true,
          confirmButtonColor: '#444F34',
          cancelButtonColor: '#AB4D21',
          confirmButtonText: 'Yes, delete it!',
          allowOutsideClick: false,
          allowEscapeKey: false,
          reverseButtons: true,
        }).then((result) => {
          if (result.value) {
            if (this.data.itemList.length > 1) {
              this.isCartUpdated = true;
              item.portion = null;
              item.price = 0;
              this.data.itemList.splice(index, 1);
            } else {
              this.alertService.error(
                'Atleast one dish should be in the cart to edit this order.'
              );
            }
          }
        });
      }
    } else {
      let index = this.data.mealPrepItemList.findIndex(
        (x) => x.itemId == item.dishId
      );
      if (index > -1) {
        Swal.fire({
          title: 'Delete MealPrep',
          text: 'Are you sure you want to remove this mealprep?',
          icon: 'warning',
          showCancelButton: true,
          confirmButtonColor: '#444F34',
          cancelButtonColor: '#AB4D21',
          confirmButtonText: 'Yes, delete it!',
          allowOutsideClick: false,
          allowEscapeKey: false,
          reverseButtons: true,
        }).then((result) => {
          if (result.value) {
            if (this.data.mealPrepItemList.length > 1) {
              this.isCartUpdated = true;
              item.portion = null;
              item.price = 0;
              this.data.mealPrepItemList.splice(index, 1);
            } else {
              this.alertService.error(
                'Atleast one dish should be in the cart to edit this order.'
              );
            }
          }
        });
      }
    }
  }

  searchModelChange(text: string): void {
    this.filterModel.name = text;
  }

  // filterByCategory(categoryName): void {
  //   if (categoryName != 'all') {
  //     let filteredItems = this.menuOrignalCollection.filter(
  //       (x) => x.categoryName.toLowerCase() == categoryName.toLowerCase()
  //     );
  //     this.menuCollection = [...filteredItems];
  //     this.activeCategory = categoryName;
  //   } else {
  //     this.menuCollection = [...this.menuOrignalCollection];
  //     this.activeCategory = 'all';
  //   }
  // }

  goBack(): void {
    this.emitGoBack.emit(this.isCartUpdated);
  }

  decreasePortion(item): void {
    let min = 0;
    let findIndex = item.portionPriceJson.findIndex(
      (x) => x.portion == item.showPortion
    );

    if (findIndex > min) {
      let indx = findIndex - 1;
      item.showPrice = item.portionPriceJson[indx].price;
      item.showPortion = item.portionPriceJson[indx].portion;
    }
  }

  increasePortion(item): void {
    let findIndex = item.portionPriceJson.findIndex(
      (x) => x.portion == item.showPortion
    );
    let max =
      item.portionPriceJson.length > 0 ? item.portionPriceJson.length - 1 : 0;
    if (findIndex < max) {
      let indx = findIndex + 1;
      item.showPrice = item.portionPriceJson[indx].price;
      item.showPortion = item.portionPriceJson[indx].portion;
    }
  }

  // ON DESTROY UNSUBSCRIBE THE SUBSCRIPTION
  ngOnDestroy(): void {
    this.detectScroll = true;
    this.ngUnsubscribe$.next(true);
    this.ngUnsubscribe$.complete();
  }
  addmorecombos(combo) {
    this.isMoreCombos = !this.isMoreCombos;
    this.selectedCombo = combo;
    this.hidengenieinfo.emit(false);
  }
  showmoredishesmodal(event) {
    if (event) {
      this.isCartUpdated = true;
    }
    this.isMoreCombos = false; //!this.isMoreCombos;
    this.showgenieinfo.emit(true);
    // this.menuCollection.map((x) => {
    //   let item = this.data.comboItemList.find((y) => y.comboId == x.dishId);
    //   if (item != null) {
    //     x.isSelected = true;
    //     x.selectedCartPortion = item.portionSize;
    //     x.selectedCartPrice = item.price;
    //     x.showPrice = item.price;
    //     x.showPortion = item.portionSize;
    //   }
    // });
    this.allComboCollection.map((x) => {
      let item = this.data.comboItemList.find((y) => y.comboId == x.dishId);
      if (item != null) {
        x.isSelected = true;
        x.selectedCartPortion = item.portionSize;
        x.selectedCartPrice = item.price;
        x.showPrice = item.price;
        x.showPortion = item.portionSize;
        x.comboPriceJson = item.portionPriceJson;
      }
    });
    setTimeout(() => {
      if (this.moreDishesWrapper) {
        this.dishscrolltoTop(this.moreDishesWrapper.nativeElement);
      }
    }, 200);
  }
  dishscrolltoTop(el: HTMLElement) {
    el.scrollIntoView({ behavior: 'smooth' });
  }
}
