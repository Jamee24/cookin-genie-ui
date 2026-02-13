import {
  Component,
  EventEmitter,
  Input,
  OnDestroy,
  OnInit,
  Output,
} from '@angular/core';
import {
  MealPrepService, IMealPrepCategoriesCollection,
  IMealPrepDishes,
  MEAL_PREP_CATEGORY,
  MEAL_PREP_CATEGORY_LABEL,
} from '@cookingenie/utility';
import { takeUntil } from 'rxjs/operators';
import { Subject, timer } from 'rxjs';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-add-meal-prep-dishes',
  templateUrl: './add-meal-prep-dishes.component.html',
  styleUrls: ['./add-meal-prep-dishes.component.scss'],
})
export class AddMealPrepDishesComponent implements OnInit, OnDestroy {
  @Input() dayNumber = 1;
  @Input() genieId = '';
  @Input() mealPrepCategoryData: IMealPrepCategoriesCollection[] = [];
  @Output() emitCloseEvent = new EventEmitter();
  @Output() emitMealPrepCategories = new EventEmitter<
    IMealPrepCategoriesCollection[]
  >();
  @Output() onScrollTop = new EventEmitter();
  private emitObj = { apiCalled: false, data: null };
  public mealPrepCategoryId = MEAL_PREP_CATEGORY;
  public mealPrepCategoryname = MEAL_PREP_CATEGORY_LABEL;
  public mealPrepCategories: IMealPrepCategoriesCollection[] = [
    {
      mealPrepCategoryId: MEAL_PREP_CATEGORY.Breakfast,
      mealPrepCategoryName: MEAL_PREP_CATEGORY[MEAL_PREP_CATEGORY.Breakfast],
      dishes: [],
    },
    {
      mealPrepCategoryId: MEAL_PREP_CATEGORY.Lunch,
      mealPrepCategoryName: MEAL_PREP_CATEGORY[MEAL_PREP_CATEGORY.Lunch],
      dishes: [],
    },
    {
      mealPrepCategoryId: MEAL_PREP_CATEGORY.Snack,
      mealPrepCategoryName: MEAL_PREP_CATEGORY[MEAL_PREP_CATEGORY.Snack],
      dishes: [],
    },
    {
      mealPrepCategoryId: MEAL_PREP_CATEGORY.Dinner,
      mealPrepCategoryName: MEAL_PREP_CATEGORY[MEAL_PREP_CATEGORY.Dinner],
      dishes: [],
    },
  ];
  public showDishesIndex = -1;
  public mealPrepDishesCollection: IMealPrepDishes[] = [];
  // @Input() set mealPrepCategoryData(data:IMealPrepCategoriesCollection[]) {
  //   if(!data) return;
  //   this.mealPrepCategories.map(obj => data.find(o => o.mealPrepCategoryId === obj.mealPrepCategoryId) || obj);
  // }
  private ngUnsubscribe$ = new Subject();
  public searchTerm: string = '';
  styles = {
    height: '37px',
    top: '12px',
  };

  constructor(
    private mealPrepService: MealPrepService,
    private alertService: ToastrService
  ) { }

  ngOnInit(): void {
    this.getMealPrepDishes();
    this.preSetMealPrepData();
  }

  closeComponent(): void {
    this.emitCloseEvent.emit(this.emitObj);
  }

  openDishesComponent(index: number): void {
    this.onScrollTop.emit();
    this.showDishesIndex = this.showDishesIndex !== index ? index : -1;
    this.checkedDishes();
  }

  preSetMealPrepData(): void {
    if (this.mealPrepCategoryData) {
      const result = this.mealPrepCategories.map((x) => {
        const item = this.mealPrepCategoryData.find(
          ({ mealPrepCategoryId }) =>
            mealPrepCategoryId === x.mealPrepCategoryId
        );
        return item ? item : x;
      });
      this.mealPrepCategories = [...result];
    }
  }

  onSearch(event) {
    this.searchTerm = event;
  }

  checkedDishes(): void {
    this.mealPrepDishesCollection.map((x) => (x.isSelected = false));
    if (
      this.mealPrepCategories[this.showDishesIndex].dishes &&
      this.mealPrepCategories[this.showDishesIndex].dishes.length > 0
    ) {
      this.mealPrepCategories[this.showDishesIndex].dishes.forEach((el) => {
        this.mealPrepDishesCollection.map((x) => {
          if (x.id === el.id) {
            x.isSelected = true;
          }
        });
      });
    }
  }

  getMealPrepDishes(): void {
    this.mealPrepService
      .getAllMealPrepDishesByGenieId(this.genieId)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((res) => {
        if (res && res.data) {
          // const newArrayOfObj = res.data.map(({
          //   dishId: id,
          //   dishName: name,
          //   ...rest
          // }) => ({
          //   id,
          //   name,
          //   ...rest
          // }));
          this.mealPrepDishesCollection = res.data;
        }
      });
  }

  onSelectDish(dish: IMealPrepDishes): void {
    if (dish) {
      const idx = this.mealPrepCategories[
        this.showDishesIndex
      ].dishes.findIndex((x) => x.id === dish.id);
      if (idx !== -1) {
        const filter = this.mealPrepCategories[
          this.showDishesIndex
        ].dishes.filter((el) => el.id !== dish.id);
        this.mealPrepCategories[this.showDishesIndex].dishes = [...filter];
      } else {
        const obj = { isSelected: true, ...dish };
        this.mealPrepCategories[this.showDishesIndex].dishes.push(obj);
      }
    }
  }

  addCategory(): void {
    const restArray = this.mealPrepCategories.filter(
      (x) => x.dishes && x.dishes.length > 0
    );
    // const categoryCollection: CategoryCollection[] = [];
    if (restArray && restArray.length > 0) {
      // restArray.forEach(x => {
      //   let obj = {
      //     mealPrepCategoryId: Number(x.mealPrepCategoryId),
      //     dishIds: x.dishes.map(({ dishId }) => dishId),
      //   }
      //   categoryCollection.push(obj);
      // });
      this.emitMealPrepCategories.emit(restArray);
      timer(400).subscribe(() => this.closeComponent());
    }
  }

  // addCategory(): void {
  //   const clone = [...this.mealPrepCategories];
  //   // const restArray = clone.map(({ dishes, ...rest }) => rest);
  //   const restArray = clone.filter(x => (x.dishes && x.dishes.length > 0));
  //   if (restArray && restArray.length > 0) {
  //     this.emitMealPrepCategories.emit(restArray)
  //   } else {
  //     this.alertService.error('Please select dishes on atleast one category.');
  //   }
  // }

  ngOnDestroy(): void {
    this.ngUnsubscribe$.next(true);
    this.ngUnsubscribe$.complete();
  }
}
