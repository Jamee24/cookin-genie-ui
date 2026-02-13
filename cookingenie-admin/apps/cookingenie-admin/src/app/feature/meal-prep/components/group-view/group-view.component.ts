import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { MealPrepService , MEAL_PREP_STATUS} from '@cookingenie/utility';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-group-view',
  templateUrl: './group-view.component.html',
  styleUrls: ['./group-view.component.scss'],
})
export class GroupViewComponent implements OnInit {
  @Input() mealPrepData: any = [];
  @Input() activeTab = MEAL_PREP_STATUS.Approved;
  @Output() emitOutput = new EventEmitter();
  public activeGroupIndex = -1;

  constructor(
    private mealPrepService: MealPrepService,
    private router: Router,
    private alertService: ToastrService
  ) {}

  ngOnInit(): void {}

  toggleGenieGroup(index: number): void {
    this.activeGroupIndex = index != this.activeGroupIndex ? index : -1;
  }

  changeStatus(mealPrepId: any) {
    const model = {
      MealPrepId: mealPrepId,
      StatusId: 3,
    };
    this.mealPrepService.updateMealPrepStatus(model).subscribe((result) => {
      if (result?.data) {
        this.mealPrepData.genieCollection.forEach((genie) => {
          genie.mealPrepCollection.forEach((x) => {
            if (x.mealPrepId === mealPrepId) {
              x.statusId = 3;
            }
          });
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
        this.mealPrepData.genieCollection.forEach((genie) => {
          genie.mealPrepCollection.forEach((x) => {
            if (x.mealPrepId === mealPrepId) {
              x.statusId = 4;
            }
          });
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
        this.mealPrepData.genieCollection.forEach((genie) => {
          genie.mealPrepCollection.forEach((x) => {
            if (x.mealPrepId === mealPrepId) {
              x.statusId = 4;
            }
          });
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
              this.mealPrepData.genieCollection.forEach((genie) => {
                genie.mealPrepCollection.forEach((mealPrep) => {
                  if (mealPrep.mealPrepId === item.mealPrepId) {
                    genie.mealPrepCollection = genie.mealPrepCollection.filter(
                      (x) => x.comboId != item.mealPrepId
                    );
                    if (genie.mealPrepCollection.length == 0) {
                      this.mealPrepData.genieCollection =
                        this.mealPrepData.genieCollection.filter(
                          (y) => y.genieId != item.genieId
                        );
                    }
                  }
                });
              });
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
