import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import Swal from 'sweetalert2';
import { ComboService } from '@cookingenie/utility';

@Component({
  selector: 'app-list-view',
  templateUrl: './list-view.component.html',
  styleUrls: ['./list-view.component.scss'],
})
export class ListViewComponent implements OnInit {
  @Input() hasApprovedTab: boolean;
  @Input() hasDraftTab: boolean;
  @Input() comboData: any = [];
  @Input() activeTab: any;
  @Output() emitOutput = new EventEmitter();
  constructor(
    private comboService: ComboService,
    private router: Router,
    private alertService: ToastrService
  ) {}

  ngOnInit(): void {}
  redirectToDetail(comboId: any) {
    this.router.navigate(['/combo/detail', comboId]);
  }

  changeStatus(comboId: any) {
    this.comboService.comboStatusChange(comboId, 1).subscribe((result) => {
      if (result?.data) {
        this.comboData.collection = this.comboData?.collection.filter(
          (x) => x.comboId != comboId
        );

        this.alertService.success('Chef Special approved successfully');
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

  changeStatusToOnline(comboId: any) {
    this.comboService.comboStatusChange(comboId, 1).subscribe((result) => {
      if (result?.data) {
        this.comboData.collection.forEach((x: any) => {
          if (x.comboId == comboId) {
            x.statusId = 1;
          }
        });

        this.alertService.success('Chef Special online successfully');
        var obj = {
          statusChange: true,
          paginationUpdate: true,
        };
        // this.emitOutput.emit(obj);
      } else {
        this.alertService.error('Something went wrong');
      }
    });
  }

  changeStatusToOffline(comboId: any) {
    this.comboService.comboStatusChange(comboId, 5).subscribe((result) => {
      if (result?.data) {
        this.comboData.collection.forEach((x: any) => {
          if (x.comboId == comboId) {
            x.statusId = 5;
          }
        });
        this.alertService.success('Chef Special offline successfully');
        var obj = {
          statusChange: true,
          paginationUpdate: true,
        };
        // this.emitOutput.emit(obj);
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
        this.comboService.deleteCombo(item.comboId).subscribe((result) => {
          if (result?.data) {
            this.comboData.collection = this.comboData?.collection.filter(
              (x) => x.comboId != item.comboId
            );
            this.alertService.success('Chef special deleted successfully');
            var obj = {
              statusChange: false,
              paginationUpdate: true,
            };
            this.emitOutput.emit(obj);
          } else {
            this.alertService.error('You cannot delete the chef special as it is included in upcoming order.');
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
