import { CheckboxComponent } from '@cookingenie/forms';
import { Component, EventEmitter, Input, OnDestroy, OnInit, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AddToCartComboItems, AddToCartItem, CartItemType, ChefSpecialDetail, ComboCategory, ComboDetail, ComboDish, NoWhitespaceOnlyDirective, PricePersonInfo, SlideInOutAnimation, SlideUpAnimation, deepClone } from '@cookingenie/utility';
import { ButtonModule } from '@cookingenie/button';
import { ReadMoreComponent } from '@cookingenie/ui/misc';
import { IconsComponent } from '@cookingenie/icons';
import { PricePersonDropdownComponent } from '@cookingenie/dropdown';
import { AddDishEvent } from '../dish-card/dish-card.component';
import { FormsModule } from '@angular/forms';
import { Subject, debounceTime, takeUntil } from 'rxjs';

@Component({
  selector: 'cg-customize-chef-special-card',
  standalone: true,
  imports: [
    CommonModule,
    CheckboxComponent,
    ButtonModule,
    ReadMoreComponent,
    IconsComponent,
    PricePersonDropdownComponent,
    FormsModule,
    NoWhitespaceOnlyDirective
  ],
  templateUrl: './customize-chef-special-card.component.html',
  animations: [SlideUpAnimation, SlideInOutAnimation]
})
export class CustomizeChefSpecialCardComponent implements OnInit {

  @Input() comboDetail: ChefSpecialDetail | null = null;
  @Input() isModifyOrder = false;
  @Input() selectedPrice!: PricePersonInfo;
  // @Output() addToCart = new EventEmitter<AddToCartItem>();
  @Output() addToCart = new EventEmitter<AddToCartComboItems>();
  @Output() instructionChange = new EventEmitter<AddDishEvent>();
  @Output() emitButtonDisabled = new EventEmitter<boolean>();
  // @Output() triggerChange = new EventEmitter<boolean>();

  public CartComboItemList: any = [];
  public CourseWithNoDish: any = [];
  public courseWithNoDish = '';
  showInputs = false;
  public orderComboDetail: ComboDetail[] = [];
  selectedInstructions: string | null = null;
  categories: ComboCategory[] = [];
  extraCostCollection = [];

  isImageError = false;
  defaultImage = 'https://via.placeholder.com/786x219';
  showFullDescription = false;

  isDisabled = true;
  isEditMode = false;

  // private checkboxSubject = new Subject<boolean>();
  // private readonly debounceTimeMs = 500;

  ngOnInit(): void {
    if (this.comboDetail) {
      this.isEditMode = this.isModifyOrder || !!this.comboDetail.cartItemId;
      const index = this.comboDetail.portionPriceJson.findIndex((x: any) => x.portion == this.comboDetail?.portionSize);
      const idx = index > -1 ? index : 0;
      if (this.isModifyOrder) {
        this.selectedPrice = {
          portion: this.comboDetail.portionPriceJson[idx].portion,
          price: this.comboDetail.portionPriceJson[idx].price,
          isCartPortion: true
        }
      }
      // else {
      //   this.selectedPrice = {
      //     portion: this.comboDetail.portionPriceJson[idx].portion,
      //     price: this.comboDetail.portionPriceJson[idx].price,
      //     isCartPortion: true
      //   }
      // }

      this.categories = this.comboDetail.comboViewCategoriesDto.map(item => {
        item.selectedItems = [];
        item.comboViewDishesDto = item.comboViewDishesDto.map(dish => {
          if (dish.isAlreadyInCart) {
            item.selectedItems.push(dish.dishId);
            dish.tempInstruction = dish.instruction || '';
          }
          if (dish.isAlreadyInOrder) {
            item.selectedItems.push(dish.dishId);
            dish.tempInstruction = dish.instruction || '';
          }
          // const ingredients: string[] = JSON.parse(dish.dishIngredients);
          // if (ingredients?.length) {
          //   dish.dishIngredients = ingredients.join(' | ');
          // }
          return dish;
        });

        const { selected, notSelected } = item.comboViewDishesDto.
          reduce((acc, cur) => {
            if (cur.isAlreadyInCart) {
              acc.selected.push(cur);
            } else if (cur.isAlreadyInOrder) {
              acc.selected.push(cur);
            } else {
              acc.notSelected.push(cur);
            }
            return acc;
          }, {
            selected: [] as ComboDish[],
            notSelected: [] as ComboDish[]
          }
          );

        if (selected.length >= item.noOfItemAllowed) {
          if (item.price > 0) {
            selected.forEach(s => {
              s.isAdditionalDish = s.isExtraCost;
            });
            notSelected.forEach(ns => {
              ns.isAdditionalDish = true;
            });
          } else {
            notSelected.forEach(ns => {
              ns.isDisabled = true;
            });
          }
        }

        return item;
      });
      this.categories = deepClone(this.categories);
      this.isDisabled = !this.isFormValid();
      this.emitButtonDisabled.emit(this.isDisabled);
    }
  }

  toggleCheckbox(event: any, indexCategory: number, indexDish: number): void {
    const checked = event.target.checked;
    const category = this.categories[indexCategory];
    const dish = category.comboViewDishesDto[indexDish];

    // Reset dish intructions on dish checkbox toggle
    dish.instruction = '';
    dish.tempInstruction = '';

    if (category && dish) {
      if (!this.isModifyOrder) {
        dish.isAlreadyInCart = checked;
        const selectedDishes = category.comboViewDishesDto.filter(x => x.isAlreadyInCart);

        if (checked) {
          category.selectedItems.push(dish.dishId);
          // Show extra cost for extra dishes
          if (selectedDishes.length > category.noOfItemAllowed) {
            dish.isExtraCost = true;
          }

          // Set additional dishes when they are available at extra price
          if (selectedDishes.length >= category.noOfItemAllowed) {
            category.comboViewDishesDto.forEach((dish) => {
              if (!dish.isAlreadyInCart) {
                dish.isAdditionalDish = true;
                if (category.price == 0) {
                  dish.isDisabled = true;
                }
              }
            });
          }
        } else {
          const idx = category.selectedItems.findIndex(i => i === dish.dishId);
          if (idx > -1) {
            category.selectedItems.splice(idx, 1);
          }

          dish.isExtraCost = false;

          if (selectedDishes.length === category.noOfItemAllowed) {
            category.comboViewDishesDto.forEach((dish) => {
              dish.isExtraCost = false;
              if (dish.isAlreadyInCart) {
                dish.isAdditionalDish = false;
                dish.isDisabled = false;
              } else {
                dish.isAdditionalDish = true;
              }
            })
          } else if (selectedDishes.length < category.noOfItemAllowed) {
            category.comboViewDishesDto.forEach((dish) => {
              dish.isAdditionalDish = false;
              dish.isDisabled = false;
            });
          } else {
            if (!dish.isAdditionalDish) {
              dish.isAdditionalDish = true;
              for (const d of category.comboViewDishesDto) {
                if (d.isAlreadyInCart && d.isAdditionalDish) {
                  d.isAdditionalDish = false;
                  d.isDisabled = false;
                  break;
                }
              }
            }
          }
        }
      } else {
        dish.isAlreadyInOrder = checked;
        const selectedDishes = category.comboViewDishesDto.filter(x => x.isAlreadyInOrder);

        if (checked) {
          category.selectedItems.push(dish.dishId);
          // Show extra cost for extra dishes
          if (selectedDishes.length > category.noOfItemAllowed) {
            dish.isExtraCost = true;
          }

          // Set additional dishes when they are available at extra price
          if (selectedDishes.length >= category.noOfItemAllowed) {
            category.comboViewDishesDto.forEach((dish) => {
              if (!dish.isAlreadyInOrder) {
                dish.isAdditionalDish = true;
                if (category.price == 0) {
                  dish.isDisabled = true;
                }
              }
            });
          }
        } else {
          const idx = category.selectedItems.findIndex(i => i === dish.dishId);
          if (idx > -1) {
            category.selectedItems.splice(idx, 1);
          }

          dish.isExtraCost = false;

          if (selectedDishes.length === category.noOfItemAllowed) {
            category.comboViewDishesDto.forEach((dish) => {
              dish.isExtraCost = false;
              if (dish.isAlreadyInOrder) {
                dish.isAdditionalDish = false;
                dish.isDisabled = false;
              } else {
                dish.isAdditionalDish = true;
              }
            })
          } else if (selectedDishes.length < category.noOfItemAllowed) {
            category.comboViewDishesDto.forEach((dish) => {
              dish.isAdditionalDish = false;
              dish.isDisabled = false;
            });
          } else {
            if (!dish.isAdditionalDish) {
              dish.isAdditionalDish = true;
              for (const d of category.comboViewDishesDto) {
                if (d.isAlreadyInOrder && d.isAdditionalDish) {
                  d.isAdditionalDish = false;
                  d.isDisabled = false;
                  break;
                }
              }
            }
          }
        }
      }
    }
    this.isDisabled = !this.isFormValid();
    this.emitButtonDisabled.emit(this.isDisabled);
    this.onAddUpdateCombo();
  }

  onPriceSelectionChange(priceInfo: PricePersonInfo): void {
    this.selectedPrice = priceInfo;
    this.isDisabled = !this.isFormValid();
  }

  cancelInstructionUpdate(dish: ComboDish): void {
    dish.tempInstruction = dish.instruction;
    dish.isEditInstruction = false;
  }

  removeInstruction(dish: ComboDish): void {
    dish.instruction = '';
    dish.tempInstruction = '';
    this.isDisabled = !this.isFormValid();
    this.emitButtonDisabled.emit(this.isDisabled);
    if (this.isModifyOrder) {
      this.instructionChange.emit({
        type: 'update_instruction',
        itemId: dish.dishId,
        cartItemId: '',
        instruction: ''
      });
     }
  }

  addUpdateItemInstruction(val: string, itemId: string): void {

    //if (!this.isModifyOrder) {
    //  this.instructionChange.emit({
    //    type: 'update_instruction',
    //    itemId,
    //    cartItemId: this.comboDetail?.cartItemId,
    //    instruction: val
    //  });
    //}
    //else {
    this.categories.forEach(category => {
      category.comboViewDishesDto.forEach(dish => {
        if (dish.dishId == itemId) {
          dish.tempInstruction = val.trim();
          dish.instruction = val.trim();
          dish.isEditInstruction = false;
        }
      })
    });
    this.isDisabled = !this.isFormValid();
    this.emitButtonDisabled.emit(this.isDisabled);
    if (this.isModifyOrder) {
      this.instructionChange.emit({
        type: 'update_instruction',
        itemId,
        cartItemId: '',
        instruction: val
      });
     }
    //}
  }

  onAddUpdateCombo(type?: string): void {
    //const comboDetail: ComboDetail[] = [];
    this.orderComboDetail = [];
    this.CartComboItemList = [];
    this.CourseWithNoDish = [];
    this.courseWithNoDish = '';
    this.categories.forEach(category => {
      this.CartComboItemList = [];
      category.comboViewDishesDto.forEach(dish => {
        if (dish.isAlreadyInCart || dish.isAlreadyInOrder) {
          const cartItem: ComboDetail = {
            itemId: dish.dishId,
            price: dish.isExtraCost ? dish.price * this.selectedPrice.portion : 0,
            instruction: dish.instruction,
            isExtraDish: dish.isExtraCost,
            perPortionPrice: dish.price,
          };

          this.orderComboDetail.push(cartItem);
          this.CartComboItemList.push(cartItem);
        }
      });
      if (this.CartComboItemList.length == 0) {
        this.CourseWithNoDish.push(category.courseName);
      }
    });

    if (this.CourseWithNoDish.length > 0) {
      this.courseWithNoDish = this.CourseWithNoDish.join(', ');
    }

    if (this.comboDetail) {
      const item: AddToCartItem = {
        itemId: this.comboDetail.comboId,
        portionSize: this.selectedPrice.portion,
        price: this.selectedPrice.price,
        cartComboItemEditDetail: this.orderComboDetail,
        genieId: this.comboDetail.genieId,
        genieName: this.comboDetail.genieName,
        genieImagePath: this.comboDetail.genieImagePath,
        itemType: CartItemType.Combo,
        giftCardCommunicationModel: [],
        itemName: this.comboDetail.comboName,
        instruction: '',
        courseWithNoDish: this.courseWithNoDish,
      }

      if (this.comboDetail.cartItemId) {
        item.cartItemId = this.comboDetail.cartItemId;
      }

      this.addToCart.emit({ payload: item, type: type ? type : '' });
    }
  }

  onImageError() {
    this.isImageError = true;
  }

  isFormValid(): boolean {
    let isValid = false;
    if (!this.isModifyOrder) {
      this.categories.forEach(category => {
        const selectedDishes = category.comboViewDishesDto.filter(d => d.isAlreadyInCart).length;
        if (selectedDishes > 0) {
          isValid = true;
        }
      });
    } else {
      this.categories.forEach(category => {
        const selectedDishes = category.comboViewDishesDto.filter(d => d.isAlreadyInOrder).length;
        if (selectedDishes > 0) {
          isValid = true;
        }
      });
    }
    return isValid;
  }

  onChangeIngredientCollection(value: string) {
    const parsedList: string[] = value ? JSON.parse(value) : '[]';
    return parsedList;
  }
}
