import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PricePersonDropdownComponent } from '@cookingenie/dropdown';
import { ButtonModule } from '@cookingenie/button';
import { DayCollection, PricePersonInfo } from '@cookingenie/utility';
import { AddDishEvent } from '../dish-card/dish-card.component';
import { IconsComponent } from '@cookingenie/icons';
import { ReadMoreComponent } from '@cookingenie/ui/misc';

@Component({
  selector: 'cg-meal-prep-card',
  standalone: true,
  imports: [CommonModule, PricePersonDropdownComponent, ButtonModule, IconsComponent, ReadMoreComponent],
  templateUrl: './meal-prep-card.component.html',
  styleUrls: ['./meal-prep-card.component.scss'],
})
export class MealPrepCardComponent implements OnInit, OnChanges{

  @Input() name!: string;
  @Input() description!: string;
  @Input() dishImagePath!: string;
  @Input() isAddedToCart!: boolean;
  @Input() priceOptions: PricePersonInfo[] = [];
  @Input() mealPrepDishes: DayCollection[] = [];
  @Input() mealPrepModifyDishes: DayCollection[] = [];
  @Input() index = 0;
  @Input() isDisableButtons = false;
  @Output() addToCart = new EventEmitter<AddDishEvent>();

  private selectedPrice: PricePersonInfo = { price: 0, portion: 0 };
  public isDishesVisible = false;

  ngOnInit(): void {
    this.sortPriceOptions();
    this.selectionPriceOption();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes) {
      this.sortPriceOptions();
      this.selectionPriceOption();
    }
  }

  selectionPriceOption(): void {
    if (this.priceOptions) {
      this.selectedPrice = this.priceOptions.find((x) => x.isOrderPortion || x.isCartPortion) || this.priceOptions[0];
    }
  }

  getDefaultOption(): PricePersonInfo {
    if (this.isAddedToCart) {
      return this.priceOptions.find(op => op.isCartPortion) || this.priceOptions.find(op => op.isOrderPortion) || this.priceOptions[0];
    }
    return this.priceOptions[0];
  }

  onPriceSelectionChange(priceInfo: PricePersonInfo): void {
    this.selectedPrice = priceInfo;
    if (this.isAddedToCart) {
      this.addToCart.emit({
        type: 'update_portion',
        selectedPrice: priceInfo
      });
    }
  }
  sortPriceOptions(): void {
    if (this.priceOptions) {
      this.priceOptions.sort((a, b) => a.portion - b.portion);
    }
  }
  onAddClicked(): void {
    this.isDisableButtons = true;
    this.addToCart.emit({
      type: 'add',
      selectedPrice: this.selectedPrice
    });
    setTimeout(() => {
      this.isDisableButtons = false;
    }, 5000);
  }

  onEditClicked(): void {
    this.isDisableButtons = true;
    this.addToCart.emit({
      type: 'update',
      selectedPrice: this.selectedPrice
    });
    setTimeout(() => {
      this.isDisableButtons = false;
    }, 5000);
  }

  onViewAllDishes(): void {
    this.isDishesVisible = !this.isDishesVisible;
  }
}
