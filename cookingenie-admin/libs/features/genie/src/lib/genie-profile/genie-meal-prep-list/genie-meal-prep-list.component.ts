import { Component, Input, OnInit, OnDestroy } from '@angular/core';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import Swal from 'sweetalert2';
import { ToastrService } from 'ngx-toastr';
import { MealPrepService, DefaultPageSize, MEAL_PREP_STATUS } from '@cookingenie/utility';

@Component({
  selector: 'app-genie-meal-prep-list',
  templateUrl: './genie-meal-prep-list.component.html',
  styleUrls: ['./genie-meal-prep-list.component.scss'],
})
export class GenieMealPrepListComponent implements OnInit, OnDestroy {
  @Input() genieId = '';
  public mealPrepCollection: any = [];
  public pagingModel = {
    currentPage: 1,
    pageSize: DefaultPageSize,
    totalRecords: 0,
  };
  public MEAL_PREP_STATUS = MEAL_PREP_STATUS;
  private ngUnsubscribe$ = new Subject();

  constructor(
    private mealPrepService: MealPrepService,
    private alertService: ToastrService
  ) { }

  ngOnInit(): void {
    this.getMealPreps();
  }

  getMealPreps(): void {
    const payload = {
      genieId: this.genieId,
      orderId: null,
      cartId: null,
    };
    this.mealPrepService
      .getMealPrepListByGenieId(payload)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe({
        next: (res) => {
          if (res && res.data) {
            this.mealPrepCollection = res.data;
          }
        },
        error: (error) => {
          return;
        },
      });
  }

  deleteMealPrep(item: any) {
    Swal.fire({
      allowOutsideClick: false,
      allowEscapeKey: false,
      title: 'Are you sure?',
      text: 'you want to delete this meal prep',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes, Delete It',
      cancelButtonText: 'Cancel',
      confirmButtonColor: '#444F34',
      cancelButtonColor: '#AB4D21',
      reverseButtons: true,
    }).then((result) => {
      if (result.isConfirmed) {
        this.mealPrepService
          .deleteMealPrep(item.itemId)
          .pipe(takeUntil(this.ngUnsubscribe$))
          .subscribe((result) => {
            if (result?.data) {
              this.alertService.success('Meal prep deleted successfully');
              this.getMealPreps();
            } else {
              this.alertService.error('You cannot delete the meal prep as it is included in upcoming order.');
            }
          });
      }
    });
  }

  changeStatus(mealPrepId: string, statusId: number): void {
    const data = { mealPrepId: mealPrepId, statusId: statusId };
    this.mealPrepService
      .updateMealPrepStatus(data)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((result) => {
        if (result?.data) {
          this.getMealPreps();
          this.alertService.success('Meal prep status updated successfully');
        } else {
          this.alertService.error('Failed to update meal prep status');
        }
      });
  }

  ngOnDestroy(): void {
    this.ngUnsubscribe$.next(true);
    this.ngUnsubscribe$.complete();
  }
}
