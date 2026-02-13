import { Component, OnInit } from '@angular/core';
import { DatePipe } from '@angular/common';
import { ManageSchedularService } from '@cookingenie/utility';
import { EditSchedularBarService } from './component/sidebar/edit-schedular-bar.service';
import { BsDatepickerConfig } from 'ngx-bootstrap/datepicker';
import { FormBuilder, FormGroup } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';

import * as moment from 'moment';
import { tr } from 'date-fns/locale';
@Component({
  selector: 'app-manage-scheduler',
  templateUrl: './manage-scheduler.component.html',
  styleUrls: ['./manage-scheduler.component.scss'],
})
export class ManageSchedulerComponent implements OnInit {
  updatevalue36: Date = new Date();
  updatevalue32: any;
  colorTheme = 'theme-dark-blue';
  dataList: any;
  flagBar: boolean = false;
  bsConfig: Partial<BsDatepickerConfig>;
  notificationType32: boolean = false;
  notificationType34: boolean = false;
  notificationType38: boolean = false;
  notificationType36: boolean = false;
  notificationType29: boolean = false;
  notificationType40: boolean = false;
  formGroupBuilder!: FormGroup;
  constructor(
    private _alertService: ToastrService,
    private formBuilder: FormBuilder,
    private manageSchedularService: ManageSchedularService,
    private datePipe: DatePipe,
    private _editSchedularBarService: EditSchedularBarService
  ) {
    this.manageSchedularService.setManageSchedularListView();
    this.getManageSchedularList();
    this._editSchedularBarService.editBarObs.subscribe(
      (f) => (this.flagBar = f.flag)
    );
    this.bsConfig = Object.assign(
      {},
      {
        containerClass: this.colorTheme,
        isAnimated: true,
        showWeekNumbers: false,
        minDate: new Date(),
      }
    );
  }

  ngOnInit() {
    this.setDynamicForm();
  }

  getManageSchedularList() {
    this.manageSchedularService.get().subscribe((result) => {
      this.dataList = result.data;

      this.dataList.forEach((x, index) => {
        if (parseInt(x.notificationId) === 34) {
          this.formGroupBuilder.patchValue({
            OrderTips: x.executionOn,
          });
        }
        if (parseInt(x.notificationId) === 38) {
          this.formGroupBuilder.patchValue({
            OrderReminder: x.executionOn,
          });
        }
        if (parseInt(x.notificationId) === 29) {
          this.formGroupBuilder.patchValue({
            SurveryMonkey: x.executionOn,
          });
        }
        if (parseInt(x.notificationId) === 40) {
          this.formGroupBuilder.patchValue({
            OrderPrep: x.executionOn,
          });
        }
      });
    });
  }

  openToggleBarEdit32(id: any, notificationId: any) {
    this.notificationType32 = true;
    this.notificationType34 = false;
    this.notificationType38 = false;
    this.notificationType36 = false;
    this.notificationType29 = false;
    this.notificationType40 = false;
  }
  openToggleBarEdit34(id: any, notificationId: any) {
    this.notificationType34 = true;
    this.notificationType32 = false;
    this.notificationType38 = false;
    this.notificationType36 = false;
    this.notificationType29 = false;
    this.notificationType40 = false;
  }
  openToggleBarEdit36(id: any, notificationId: any) {
    this.notificationType36 = true;

    this.notificationType32 = false;
    this.notificationType34 = false;
    this.notificationType38 = false;
    this.notificationType29 = false;
    this.notificationType40 = false;
  }
  openToggleBarEdit38(id: any, notificationId: any) {
    this.notificationType38 = true;
    this.notificationType32 = false;
    this.notificationType34 = false;
    this.notificationType36 = false;
    this.notificationType29 = false;
    this.notificationType40 = false;
  }
  openToggleBarEdit29(id: any, notificationId: any) {
    this.notificationType29 = true;

    this.notificationType32 = false;
    this.notificationType34 = false;
    this.notificationType36 = false;
    this.notificationType38 = false;
    this.notificationType40 = false;
  }
  openToggleBarEdit40(id: any, notificationId: any) {
    this.notificationType40 = true;

    this.notificationType32 = false;
    this.notificationType34 = false;
    this.notificationType36 = false;
    this.notificationType29 = false;
    this.notificationType38 = false;
  }

  cancelEdit(notificationId) {
    if (notificationId === 32) this.notificationType32 = false;
    else if (notificationId === 34) this.notificationType34 = false;
    else if (notificationId === 36) this.notificationType36 = false;
    else if (notificationId === 38) this.notificationType38 = false;
    else if (notificationId === 29) this.notificationType29 = false;
    else if (notificationId === 40) this.notificationType40 = false;
  }

  setDynamicForm() {
    this.formGroupBuilder = this.formBuilder.group({
      AvailablityDate: '',
      OrderTips: '',
      OrderReminder: 0,
      TodayMorningOrder: '',
      SurveryMonkey: '',
      OrderPrep: '',
    });
  }

  updatevalue(notificationId) {
    if (notificationId === 32) {
      if (
        this.formGroupBuilder.controls.AvailablityDate.value === '' ||
        this.formGroupBuilder.controls.AvailablityDate.value === 'Invalid Date'
      ) {
        this._alertService.error('Please enter valid date');
        return;
      } else {
        let model = {
          Id: notificationId,
          ExecutionOn: moment(
            this.formGroupBuilder.controls.AvailablityDate.value
          ).format('DD'),
          IsActive: true,
        };
        this.manageSchedularService.post(model).subscribe((result) => {
          this._alertService.success('Successfully update');
          this.dataList = result.data;
          this.cancelEdit(notificationId);
        });
      }
    } else if (notificationId === 34) {
      if (this.formGroupBuilder.controls.OrderTips.value === '') {
        this._alertService.error('Please provide valid time in minutes.');
      } else {
        let model = {
          Id: notificationId,
          ExecutionOn: this.formGroupBuilder.controls.OrderTips.value,
          IsActive: true,
        };
        this.manageSchedularService.post(model).subscribe((result) => {
          this._alertService.success('Successfully update');
          this.dataList = result.data;
          this.cancelEdit(notificationId);
        });
      }
    } else if (notificationId === 38) {
      if (this.formGroupBuilder.controls.OrderReminder.value === '') {
        this._alertService.error('Please provide valid days.');
      } else if (
        parseInt(this.formGroupBuilder.controls.OrderReminder.value) >= 10
      ) {
        this._alertService.error('Days should be less than 10.');
      } else if (
        parseInt(this.formGroupBuilder.controls.OrderReminder.value) === 0
      ) {
        this._alertService.error('Days should be greater than 0.');
      } else {
        let model = {
          Id: notificationId,
          ExecutionOn: this.formGroupBuilder.controls.OrderReminder.value,
          IsActive: true,
        };
        this.manageSchedularService.post(model).subscribe((result) => {
          this._alertService.success('Successfully update');
          this.dataList = result.data;
          this.cancelEdit(notificationId);
        });
      }
    } else if (notificationId === 36) {
      if (
        this.formGroupBuilder.controls.TodayMorningOrder.value === '' ||
        this.formGroupBuilder.controls.TodayMorningOrder.value === null
      ) {
        this._alertService.error('Please provide valid time in minutes.');
      } else {
        let model = {
          Id: notificationId,
          ExecutionOn: moment(
            this.formGroupBuilder.controls.TodayMorningOrder.value
          ).format('HH:mm:ss'),
          IsActive: true,
        };
        this.manageSchedularService.post(model).subscribe((result) => {
          this._alertService.success('Successfully update');
          this.dataList = result.data;
          this.cancelEdit(notificationId);
        });
      }
    } else if (notificationId === 29) {
      if (
        this.formGroupBuilder.controls.SurveryMonkey.value === '' ||
        this.formGroupBuilder.controls.SurveryMonkey.value === null
      ) {
        this._alertService.error('Please provide valid hours.');
      } else if (
        parseInt(this.formGroupBuilder.controls.SurveryMonkey.value) === 0
      ) {
        this._alertService.error('Hour should not be zero.');
      } else {
        let model = {
          Id: notificationId,
          ExecutionOn: this.formGroupBuilder.controls.SurveryMonkey.value,
          IsActive: true,
        };
        this.manageSchedularService.post(model).subscribe((result) => {
          this._alertService.success('Successfully update');
          this.dataList = result.data;
          this.cancelEdit(notificationId);
        });
      }
    } else if (notificationId === 40) {
      if (
        this.formGroupBuilder.controls.OrderPrep.value === '' ||
        this.formGroupBuilder.controls.OrderPrep.value === null
      ) {
        this._alertService.error('Please provide valid days.');
      } else if (
        parseInt(this.formGroupBuilder.controls.OrderPrep.value) === 0
      ) {
        this._alertService.error('Days should not be zero.');
      } else {
        let model = {
          Id: notificationId,
          ExecutionOn: this.formGroupBuilder.controls.OrderPrep.value,
          IsActive: true,
        };
        this.manageSchedularService.post(model).subscribe((result) => {
          this._alertService.success('Successfully update');
          this.dataList = result.data;
          this.cancelEdit(notificationId);
        });
      }
    }
  }
}
