import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import Swal from 'sweetalert2';
import { ComboService } from '@cookingenie/utility';

@Component({
  selector: 'app-group-view',
  templateUrl: './group-view.component.html',
  styleUrls: ['./group-view.component.scss'],
})
export class GroupViewComponent implements OnInit {
  public activeGroupIndex = -1;
  genieCollection: any = [];
  @Input() comboData: any = [];
  @Input() hasApprovedTab: boolean;
  @Input() activeTab: any;
  @Input() hasDraftTab: boolean;
  @Output() emitOutput = new EventEmitter();
  constructor(
    private comboService: ComboService,
    private router: Router,
    private alertService: ToastrService
  ) {}

  ngOnInit(): void {}

  toggleGenieGroup(index: number): void {
    this.activeGroupIndex = index != this.activeGroupIndex ? index : -1;
  }
  redirectToDetail(comboId: any) {
    this.router.navigate(['/combo/detail', comboId]);
  }
  getDishes(name: any) {
    return name?.split('@');
  }
  getImages(image: any) {
    if (image == '') {
      image = './assets/images/defaul_user.jpg';
    } else {
      image = image;
    }
  }

  changeStatus(genieId: any, comboId: any) {
    let refreshpagination = false;
    this.comboService.comboStatusChange(comboId, 1).subscribe((result) => {
      if (result?.data) {
        this.comboData.genieCollection.forEach((genie) => {
          genie.comboCollection.forEach((combo) => {
            if (combo.comboId === comboId) {
              genie.comboCollection = genie.comboCollection.filter(
                (x) => x.comboId != comboId
              );
              if (genie.comboCollection.length == 0) {
                this.comboData.genieCollection =
                  this.comboData.genieCollection.filter(
                    (y) => y.genieId != genieId
                  );
                refreshpagination = true;
              }
            }
          });
        });

        this.alertService.success('Chef Special approved successfully');
        var obj = {
          statusChange: true,
          paginationUpdate: refreshpagination,
        };
        this.emitOutput.emit(obj);
      } else {
        this.alertService.error('Something went wrong');
      }
    });
  }

  changeStatusToOnline(comboId: any) {
    this.comboService.comboStatusChange(comboId, 1).subscribe((result) => {
      if (result) {
        this.comboData.genieCollection.forEach((genie) => {
          genie.comboCollection.forEach((combo) => {
            if (combo.comboId === comboId) {
              combo.statusId = 1;
            }
          });
        });
        this.alertService.success('Chef Special online successfully');
      } else {
        this.alertService.error('Something went wrong');
      }
    });
  }

  changeStatusToOffline(comboId: any) {
    this.comboService.comboStatusChange(comboId, 5).subscribe((result) => {
      if (result) {
        this.comboData.genieCollection.forEach((genie) => {
          genie.comboCollection.forEach((combo) => {
            if (combo.comboId === comboId) {
              combo.statusId = 5;
            }
          });
        });
        this.alertService.success('Chef Special offline successfully');
      } else {
        this.alertService.error('Something went wrong');
      }
    });
  }
  delete(groupItem: any, comboId: any) {
    Swal.fire({
      allowOutsideClick: false,
      allowEscapeKey: false,
      title: 'Are you sure?',
      text: 'you want to delete this combo',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes, Delete It',
      cancelButtonText: 'Cancel',
      confirmButtonColor: '#444F34',
      cancelButtonColor: '#AB4D21',
      reverseButtons: true,
    }).then((result) => {
      if (result.isConfirmed) {
        let refreshpagination = false;
        this.comboService.deleteCombo(comboId).subscribe((result) => {
          if (result?.data) {
            this.comboData.genieCollection.forEach((genie) => {
              genie.comboCollection.forEach((combo) => {
                if (combo.comboId === comboId) {
                  genie.comboCollection = genie.comboCollection.filter(
                    (x) => x.comboId != comboId
                  );
                  if (genie.comboCollection.length == 0) {
                    this.comboData.genieCollection =
                      this.comboData.genieCollection.filter(
                        (y) => y.genieId != groupItem.genieId
                      );
                    refreshpagination = true;
                  }
                }
              });
            });
            this.alertService.success('Chef Special deleted successfully');
            var obj = {
              statusChange: false,
              paginationUpdate: refreshpagination,
            };
            this.emitOutput.emit(obj);
          } else {
            this.alertService.error('Something went wrong');
          }
        });
      }
    });
  }

  edit(comboId: any) {
    this.router.navigate(['/combo/update', comboId]);
  }

  resumeDraft(comboId: any) {
    this.router.navigate(['/combo/resumeCombo', comboId]);
  }
}
