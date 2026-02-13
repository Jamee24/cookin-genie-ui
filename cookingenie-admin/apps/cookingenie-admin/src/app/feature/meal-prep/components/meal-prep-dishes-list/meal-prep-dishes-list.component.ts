import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { IMealPrepDishes } from '@cookingenie/utility';

@Component({
  selector: 'app-meal-prep-dishes-list',
  templateUrl: './meal-prep-dishes-list.component.html',
  styleUrls: ['./meal-prep-dishes-list.component.scss'],
})
export class MealPrepDishesListComponent implements OnInit {
  @Input() index=0;
  @Input() dishes: IMealPrepDishes[] = [];
  @Input() disableCheckBoxes: boolean = false;
  @Input() searchTerm: string;
  @Input() keyToFilter: string[];
  @Output() emitDish = new EventEmitter<IMealPrepDishes>(null);

  constructor() {}

  ngOnInit(): void {
    this.searchTerm = '';
  }

  onSelectDish(dish: IMealPrepDishes): void {
    this.emitDish.emit(dish);
  }

  ingredients(ingredients: string) {
    let parseData = [];
    if (ingredients) {
      parseData = JSON.parse(ingredients);
    }
    return parseData;
  }
}
