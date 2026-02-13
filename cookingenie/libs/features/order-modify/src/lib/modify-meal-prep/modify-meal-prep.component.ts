import { Component, EventEmitter, Input, OnDestroy, OnInit, Output } from '@angular/core';
import { AddDishEvent } from '@cookingenie/card';
import { ChefsService, MealPrep, ModifyMealPrep } from '@cookingenie/utility';
import { Subject, finalize, takeUntil } from 'rxjs';

@Component({
  selector: 'cg-modify-meal-prep',
  templateUrl: './modify-meal-prep.component.html',
  styleUrls: ['./modify-meal-prep.component.scss'],
})
export class ModifyMealPrepComponent implements OnDestroy {

  @Input() genieId = '';
  @Input() orderId = '';
  @Input() mealPrep: ModifyMealPrep | null = null;
  @Output() emitModifyMealPrep = new EventEmitter<ModifyMealPrep>();
  public isMealPrepLoaded = false;
  private ngUnsubscribe$ = new Subject();

  constructor(
    private chefService: ChefsService,
  ) { }

  // getMealPrepMenu(): void {
  //   const payload = {
  //     genieId: this.genieId,
  //     orderId: this.orderId,
  //     statusId: 4
  //   };
  //   this.chefService.getMealPrepListByGenieId(payload)
  //     .pipe(
  //       finalize(() => (this.isMealPrepLoaded = true)),
  //       takeUntil(this.ngUnsubscribe$)
  //     )
  //     .subscribe({
  //       next: res => {
  //         this.mealPrep = res;
  //       }
  //     });
  // }

  updateMealPrep(ev: AddDishEvent, mp: ModifyMealPrep): void {
    if (ev.type === 'update_portion' && ev.selectedPrice) {
      mp.mealPrepPortionPriceJson.forEach(x => {
        if (x.portion == ev.selectedPrice?.portion) {
          x.isOrderPortion = true;
        }
        else {
          x.isOrderPortion = false;
        }
      });
      mp.portionSize = ev.selectedPrice.portion;
      mp.price = ev.selectedPrice.price;
    }

    this.emitModifyMealPrep.emit(mp);
  }

  ngOnDestroy(): void {
    this.ngUnsubscribe$.next(true);
    this.ngUnsubscribe$.complete();
  }
}
