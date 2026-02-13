import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { MealPrepService, MEAL_PREP_STATUS } from '@cookingenie/utility';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-list-view',
  templateUrl: './list-view.component.html',
  styleUrls: ['./list-view.component.scss'],
})
export class ListViewComponent implements OnInit {
  @Input() mealPrepData: any = [];
  @Input() activeTab = MEAL_PREP_STATUS.Approved;
  @Output() emitOutput = new EventEmitter();

  constructor(
    private mealPrepService: MealPrepService,
    private router: Router,
    private alertService: ToastrService
  ) {}

  ngOnInit(): void {}

  changeStatus(mealPrepId: any) {
    const model = {
      MealPrepId: mealPrepId,
      StatusId: 3,
    };
    this.mealPrepService.updateMealPrepStatus(model).subscribe((result) => {
      if (result?.data) {
        this.mealPrepData.collection.forEach((x: any) => {
          if (x.mealPrepId == mealPrepId) {
            x.statusId = 4;
          }
        });
        this.alertService.success('Meal Prep approved successfully');
        var obj = {
          statusChange: true,
          paginationUpdate: true,
        };
        this.emitOutput.emit(obj);
      } else {
        this.alertService.error('Something went wrong');
      }
    });
  }

  changeStatusToOnline(mealPrepId: any) {
    const model = {
      MealPrepId: mealPrepId,
      StatusId: 4,
    };
    this.mealPrepService.updateMealPrepStatus(model).subscribe((result) => {
      if (result?.data) {
        this.mealPrepData.collection.forEach((x: any) => {
          if (x.mealPrepId == mealPrepId) {
            x.statusId = 4;
          }
        });
        this.alertService.success('Meal Prep online successfully');
        var obj = {
          statusChange: true,
          paginationUpdate: true,
        };
        this.emitOutput.emit(obj);
      } else {
        this.alertService.error('Something went wrong');
      }
    });
  }

  changeStatusToOffline(mealPrepId: any) {
    const model = {
      MealPrepId: mealPrepId,
      StatusId: 5,
    };
    this.mealPrepService.updateMealPrepStatus(model).subscribe((result) => {
      if (result?.data) {
        this.mealPrepData.collection.forEach((x: any) => {
          if (x.mealPrepId == mealPrepId) {
            x.statusId = 5;
          }
        });
        this.alertService.success('Meal Prep offline successfully');
        var obj = {
          statusChange: true,
          paginationUpdate: true,
        };
        this.emitOutput.emit(obj);
      } else {
        this.alertService.error('Something went wrong');
      }
    });
  }

  delete(item: any) {
    Swal.fire({
      allowOutsideClick: false,
      allowEscapeKey: false,
      title: 'Are you sure?',
      text: 'you want to delete this mealprep',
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
          .deleteMealPrep(item.mealPrepId)
          .subscribe((result) => {
            if (result?.data) {
              this.mealPrepData.collection =
                this.mealPrepData?.collection.filter(
                  (x) => x.mealPrepId != item.mealPrepId
                );
              this.alertService.success('Meal Prep deleted successfully');
              var obj = {
                statusChange: false,
                paginationUpdate: true,
              };
              this.emitOutput.emit(obj);
            } else {
              this.alertService.error('Something went wrong');
            }
          });
      }
    });
  }

  edit(mealPrepId: any) {
    this.router.navigate(['/meal-prep/update', mealPrepId]);
  }

  resumeDraft(mealPrepId: any) {
    this.router.navigate(['/meal-prep/update', mealPrepId]);
  }
}
