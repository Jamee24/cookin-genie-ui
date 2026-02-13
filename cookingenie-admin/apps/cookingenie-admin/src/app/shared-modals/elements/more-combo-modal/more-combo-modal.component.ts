import { Input } from '@angular/core';
import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { Guid } from 'guid-typescript';
import { ManageOrderService, DefaultMaxComboPortion } from '@cookingenie/utility';
import * as _ from 'lodash-es';
import { ToastrService } from 'ngx-toastr'
@Component({
  selector: 'app-more-combo-modal',
  templateUrl: './more-combo-modal.component.html',
  styleUrls: ['./more-combo-modal.component.scss'],
})
export class MoreComboModalComponent implements OnInit {
  public visibleInstruction = '';
  @Input() orderdata: any;
  public itemInstruction: any = null;
  isChecked: boolean = false;
  @Output() showcombodetails = new EventEmitter();
  @Input() combo: any;
  private DefaultMaxComboPortion = DefaultMaxComboPortion;
  public comboView: any = null;
  public genieName: any = null;
  public genieId: any;
  public comboName: any;
  public comboPrice = 0;
  public additionalCost = 0;
  public comboItemId = Guid.createEmpty();
  public extraCostCollection = [];
  public showFullDescription = false;
  public CartComboItemList = [];
  public cartCategoryItem = [];
  public isMobile = false;
  public isUpdated = false;
  public selectedDishItem: any = {
    ingredients: '',
    portion: null,
    price: 0,
  };
  constructor(
    private manageOrderService: ManageOrderService,
    private alertService: ToastrService
  ) {}

  ngOnInit(): void {
    this.isMobile = false;
    this.getComboView();
  }

  gobacktomenu() {
    this.showcombodetails.emit(false);
  }
  updateState() {
    this.isChecked = true;
  }
  openmoredishesmodal() {
    this.showcombodetails.emit(false);
  }
  showComboItemDescription(item: any): void {
    this.comboItemId =
      this.comboItemId != item.dishId ? item.dishId : Guid.createEmpty();
  }

  getTagArray(item: string): any {
    return item.split(',');
  }

  openAddInstruction(item: any): void {
    this.visibleInstruction = this.visibleInstruction == '' ? item.dishId : '';
    this.itemInstruction = _.cloneDeep(item.instruction);
  }

  closeInstruction(num: number, item: any): void {
    if (num > 0) {
      item.instruction = this.itemInstruction;
    }
    this.visibleInstruction = '';
    this.itemInstruction = null;
  }

  checkNoofItem(isChecked, category, dishId) {
    this.additionalCost = 0;
    if (isChecked.currentTarget.checked) {
      const selectedItem = category.comboViewDishesDto.filter(
        (x) => x.isAlreadyInCart
      );
      if (selectedItem.length > category.noOfItemAllowed) {
        const setIsExtraCost = category.comboViewDishesDto.find(
          (x) => x.dishId === dishId
        );
        setIsExtraCost.isExtraCost = true;
        const extraCostModel = {
          dishId: setIsExtraCost.dishId,
          price: setIsExtraCost.price,
          categoryId: category.categoryId,
        };
        const dishExists = this.extraCostCollection.filter(
          (x) => x.dishId === setIsExtraCost.dishId
        );
        if (dishExists.length == 0) {
          this.extraCostCollection.push(extraCostModel);
        }
      }
      if (selectedItem.length >= category.noOfItemAllowed) {
        category.comboViewDishesDto.forEach((dish) => {
          if (!dish.isAlreadyInCart) {
            dish.isAdditionalDish = true;
            if (category.price == 0) {
              dish.isDisabled = true;
            }
          }
          if (dish.isExtraCost) {
            dish.isAdditionalDish = true;
          }
        });
      }
    } else {
      const setIsExtraCost = category.comboViewDishesDto.find(
        (x) => x.dishId === dishId
      );
      const selectedItem = category.comboViewDishesDto.filter(
        (x) => x.isAlreadyInCart
      );
      setIsExtraCost.isExtraCost = false;
      if (category.noOfItemAllowed == selectedItem.length) {
        category.comboViewDishesDto.forEach((dish) => {
          dish.isExtraCost = false;
          this.extraCostCollection = this.extraCostCollection.filter(
            (x) => x.categoryId != category.categoryId
          );
          if (dish.isAlreadyInCart) {
            dish.isAdditionalDish = false;
            dish.isDisabled = false;
          } else {
            dish.isAdditionalDish = true;
          }
        });
      }

      const extraDishExists = this.extraCostCollection.find(
        (x) => x.dishId == dishId
      );
      if (extraDishExists != null) {
        this.extraCostCollection = this.extraCostCollection.filter(
          (x) => x.dishId != dishId
        );
      }
      if (selectedItem.length > category.noOfItemAllowed) {
        if (!setIsExtraCost.isAdditionalDish) {
          setIsExtraCost.isAdditionalDish = true;
          for (const dish of category.comboViewDishesDto) {
            if (dish.isAlreadyInCart && dish.isAdditionalDish) {
              dish.isAdditionalDish = false;
              dish.isDisabled = false;
              break;
            }
          }
        }
      }
      if (selectedItem.length < category.noOfItemAllowed) {
        category.comboViewDishesDto.forEach((dish) => {
          dish.isAdditionalDish = false;
          dish.isDisabled = false;
        });
      }
    }
    if (this.extraCostCollection.length > 0) {
      this.extraCostCollection.forEach((item: any) => {
        this.additionalCost =
          this.additionalCost +
          Number(item.price * this.comboView.selectedPortion);
      });
    } else {
      this.comboView.price = this.comboPrice;
    }
  }

  getComboView() {
    // this.additionalCost = 0;
    const model = {
      comboName: this.combo.dishName
        .trim()
        .replace(/[&\/\\#,+()$~%.'":*?<>{}]/g, '-')
        .replace(/\s+/g, '-')
        .toLowerCase(),
      genieName: this.combo.genieName
        .trim()
        .replace(/[&\/\\#,+()$~%.'":*?<>{}]/g, '-')
        .replace(/\s+/g, '-')
        .toLowerCase(),
      cartId: Guid.EMPTY,
      portionSize: null,
      comboId: this.combo.dishId,
      orderId: this.orderdata.orderId,
    };
    this.manageOrderService.comboView(model).subscribe((result) => {
      this.comboView = result?.data;
      this.comboPrice = this.comboView.price;
      this.additionalCost = this.comboView.additionalCost;
      this.genieName = result?.data?.genieName;
      this.genieId = result?.data?.genieId;
      this.comboName = result?.data?.comboName;

      let item = this.orderdata.comboItemList.find(
        (y) => y.comboId == this.comboView.comboId
      );
      if (item != null) {
        this.comboView.isUpdateMode = true;
        this.comboView.selectedPortion = item.portionSize;
        this.comboView.comboViewCategoriesDto.forEach((x) => {
          x.comboViewDishesDto.forEach((dish) => {
            var dishExist = item.collection.find(
              (y) => y.dishId == dish.dishId && y.id == dish.comboItemId
            );
            if (dishExist != null) {
              dish.isAlreadyInCart = true;
              dish.instruction = dishExist.instruction;
              dish.isExtraCost = dishExist.isExtraDish;
              dish.id = dishExist.id;
            }
          });
        });
      }
      this.setPreSelectedPortion();
      this.setPreAdditionalCost();
    });
  }
  updateMenuPortion(type: number, items?: any): void {
    this.additionalCost = 0;
    let index = items.findIndex(
      (x) => x.portion == this.selectedDishItem.portion
    );
    if (
      (index == 0 && type == -1) ||
      (items.length - 1 == index && type == 1)
    ) {
      return;
    } else {
      this.selectedDishItem.portion = items[index + type].portion;
      this.selectedDishItem.price = items[index + type].price;
      this.selectedDishItem.ingredients = items[index + type].ingredients;
      this.comboView.selectedPortion = items[index + type].portion;
    }
    this.setPreAdditionalCost();
  }
  setPreSelectedPortion() {
    //if (this.comboView?.isUpdateMode == false) {
    //  this.FilterPortion();
    //}
    // this.selectedDishItem.price = this.comboView.price * this.comboView.selectedPortion;
    // this.selectedDishItem.portion = this.comboView.selectedPortion;
    let find = this.comboView.portionPriceJson.find(
      (x) => x.portion == this.comboView.selectedPortion
    );
    if (find) {
      this.selectedDishItem.price = find.price;
      this.selectedDishItem.portion = find.portion;
    }
  }
  setPreAdditionalCost() {
    this.extraCostCollection = [];
    this.additionalCost = 0;
    this.comboView?.comboViewCategoriesDto.forEach((item) => {
      const selectedItem = item.comboViewDishesDto.filter(
        (x) => x.isAlreadyInCart
      );
      item.comboViewDishesDto.forEach((dish) => {
        if (dish.isExtraCost) {
          const extraCostModel = {
            dishId: dish.dishId,
            price: dish.price,
            categoryId: item.categoryId,
          };
          const dishExists = this.extraCostCollection.filter(
            (x) => x.dishId === dish.dishId
          );
          if (dishExists.length == 0) {
            this.extraCostCollection.push(extraCostModel);
          }
          dish.isAdditionalDish = true;
        }
        if (selectedItem.length >= item.noOfItemAllowed) {
          if (!dish.isAlreadyInCart) {
            dish.isAdditionalDish = true;
          }
        }
        if (selectedItem.length == item.noOfItemAllowed && item.price == 0) {
          if (!dish.isAlreadyInCart) {
            dish.isDisabled = true;
          }
        }
      });
    });
    if (this.extraCostCollection.length > 0) {
      this.extraCostCollection.forEach((item: any) => {
        this.additionalCost =
          this.additionalCost +
          Number(item.price * this.comboView.selectedPortion);
      });
    }
  }
  GetCheckComboDishes() {
    this.CartComboItemList = [];
    this.comboView?.comboViewCategoriesDto.forEach((category) => {
      this.CartComboItemList = [];
      category.comboViewDishesDto.forEach((comboViewDishesDto) => {
        if (comboViewDishesDto.isAlreadyInCart) {
          var model = {
            CartComboId: Guid.EMPTY,
            IsDeleted: false,
            ItemId: comboViewDishesDto.dishId,
            ItemName: comboViewDishesDto.dishName,
            FilePath: comboViewDishesDto.dishImage,
            Instruction: comboViewDishesDto.instruction,
            Price:
              parseFloat(comboViewDishesDto.price) *
              parseFloat(this.comboView.selectedPortion),
            IsExtraCost: comboViewDishesDto.isExtraCost,
            IsAdditionalDish: comboViewDishesDto.isAdditionalDish,
            Id: comboViewDishesDto.id,
          };
          this.CartComboItemList.push(model);
        }
        if (this.CartComboItemList.length > 0) {
          var categoryModel = {
            CategoryName: category.categoryName,
            NoOfItemLimit: category.noOfItemAllowed,
            CartComboItemList: this.CartComboItemList,
            ComboCategoryId: category.comboCateogryId,
          };
          const categoryName = this.cartCategoryItem.filter(
            (x) => x.ComboCategoryId == category.comboCateogryId
          );
          if (categoryName.length == 0) {
            this.cartCategoryItem.push(categoryModel);
          }
        }
      });
    });
    // this.showcombodetails.emit(true);
    if (this.cartCategoryItem.length == 0) {
      this.alertService.error('Please add any dish from the combo');
      return;
    } else {
      // var portionPriceJson = [];
      // for (var i = this.comboView.minimumPortionSize; i <= this.DefaultMaxComboPortion; i++) {
      //   var portionModel = {
      //     portion: i,
      //     isCartPortion: i == this.selectedDishItem.portion ? true : false
      //   }
      //   portionPriceJson.push(portionModel);
      // }
      var portionPriceJson = [];
      if (this.comboView.comboType == 1) {
        for (
          var i = this.comboView.minimumPortionSize;
          i <= this.DefaultMaxComboPortion;
          i++
        ) {
          var portionModel = {
            portion: i,
            price: this.comboView.price * i,
            isCartPortion: i == this.selectedDishItem.portion ? true : false,
          };
          portionPriceJson.push(portionModel);
        }
      } else {
        this.comboView.portionPriceJson.forEach((portionSize) => {
          var portionModel = {
            portion: portionSize.portion,
            price: portionSize.price,
            isCartPortion:
              portionSize.portion == this.selectedDishItem.portion
                ? true
                : false,
          };
          portionPriceJson.push(portionModel);
        });
      }
      const cartModel = {
        email: null,
        genieImagePath: this.comboView?.genieImagePath,
        genieId: this.comboView?.genieId,
        genieName: this.comboView?.genieName,
        phoneNumber: null,
        imagePath: this.comboView?.bannerImagePath,
        dishName: this.comboView?.comboName,
        dishId: this.comboView?.comboId,
        cuisine: null,
      };
      const comboDetail = {
        comboBannerImage: this.comboView?.bannerImagePath,
        // price: (this.comboView?.price * this.comboView?.selectedPortion) + this.additionalCost,
        price:
          this.comboView?.portionPriceJson.find(
            (x) => x.portion == this.comboView.selectedPortion
          )?.price + this.additionalCost,
        comboName: this.comboView?.comboName,
        comboId: this.comboView?.comboId,
        // id: this.isUpdated == true ? this.comboView?.comboId : Guid.EMPTY,
        id: this.comboView?.isUpdateMode
          ? this.orderdata?.comboItemList.find(
              (x) => x.comboId == this.comboView?.comboId
            ).id
          : Guid.EMPTY,
        itemPriceForGenie: 0,
        portionPriceJson: portionPriceJson,
        portionSize: this.selectedDishItem.portion,
        collection: [],
        categoryCollection: [],
        perPortionPrice: this.comboView?.price,
        comboType: this.comboView.comboType,
      };
      let comboExists = this.orderdata.comboItemList.find(
        (x) => x.comboId == comboDetail.comboId
      );
      if (comboExists != null) {
        this.orderdata.comboItemList = this.orderdata.comboItemList.filter(
          (x) => x.comboId != comboDetail.comboId
        );
      }
      this.cartCategoryItem.forEach((category) => {
        var categoryCollectionData = comboDetail.categoryCollection.find(
          (x) => x.categoryName == category.CategoryName
        );
        if (categoryCollectionData) {
          category.CartComboItemList.forEach((dish) => {
            var dishes = {
              dishCategoryName: category.CategoryName,
              dishId: dish.ItemId,
              dishImagePath: dish.FilePath,
              dishName: dish.ItemName,
              id: dish.Id != Guid.EMPTY ? dish.Id : Guid.EMPTY,
              instruction: dish.Instruction,
              isExtraDish: dish.IsExtraCost,
              portionSize: this.selectedDishItem.portion,
              price: dish.Price,
              comboCategoryId: category.ComboCategoryId,
              isAdditionalDish: dish.IsAdditionalDish,
            };
            comboDetail.collection.push(dishes);
            var categoryDish = {
              dishCategoryName: category.CategoryName,
              dishId: dish.ItemId,
              dishImagePath: dish.FilePath,
              dishName: dish.ItemName,
              id: dish.Id != Guid.EMPTY ? dish.Id : Guid.EMPTY,
              instruction: dish.Instruction,
              isExtraDish: dish.IsExtraCost,
              portionSize: this.selectedDishItem.portion,
              price: dish.Price,
              comboCategoryId: category.ComboCategoryId,
              isAdditionalDish: dish.IsAdditionalDish,
            };
            categoryCollectionData.collection.push(categoryDish);
          });
        } else {
          var categories = {
            categoryName: category.CategoryName,
            comboCategoryId: category.ComboCategoryId,
            collection: [],
          };
          category.CartComboItemList.forEach((dish) => {
            var dishes = {
              dishCategoryName: category.CategoryName,
              dishId: dish.ItemId,
              dishImagePath: dish.FilePath,
              dishName: dish.ItemName,
              id: dish.Id != Guid.EMPTY ? dish.Id : Guid.EMPTY,
              instruction: dish.Instruction,
              isExtraDish: dish.IsExtraCost,
              portionSize: this.selectedDishItem.portion,
              price: dish.Price,
              comboCategoryId: category.ComboCategoryId,
              isAdditionalDish: dish.IsAdditionalDish,
            };
            comboDetail.collection.push(dishes);
            var categoryDish = {
              dishCategoryName: category.CategoryName,
              dishId: dish.ItemId,
              dishImagePath: dish.FilePath,
              dishName: dish.ItemName,
              id: dish.Id != Guid.EMPTY ? dish.Id : Guid.EMPTY,
              instruction: dish.Instruction,
              isExtraDish: dish.IsExtraCost,
              portionSize: this.selectedDishItem.portion,
              price: dish.Price,
              comboCategoryId: category.ComboCategoryId,
              isAdditionalDish: dish.IsAdditionalDish,
            };
            categories.collection.push(categoryDish);
          });
          comboDetail.categoryCollection.push(categories);
        }
      });
      this.orderdata.comboItemList.push(comboDetail);
      this.showcombodetails.emit(true);
    }
  }
}
