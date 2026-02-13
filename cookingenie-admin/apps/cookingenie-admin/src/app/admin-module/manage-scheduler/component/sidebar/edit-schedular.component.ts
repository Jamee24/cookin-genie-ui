import { Component, OnInit, Input } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import * as moment from 'moment';
import { ToastrService } from 'ngx-toastr';
// import { BsDatepickerConfig } from 'ngx-bootstrap';
import { range } from 'rxjs';
import { EditSchedularBarService } from './edit-schedular-bar.service';
@Component({
  selector: 'app-edit-schedular',
  templateUrl: './edit-schedular.component.html',
  styleUrls: ['./sidebar.scss'],
})
export class EditSchedularComponent implements OnInit {
  schedularId: any;
  notificationId: any;

  constructor(
    private _editSchedularBarService: EditSchedularBarService,
    private _alertService: ToastrService,
    private formBuilder: FormBuilder
  ) {}

  ngOnInit() {
    let subscription = this._editSchedularBarService.editBarObs.subscribe(
      (result) => {}
    );
    subscription.unsubscribe();
  }

  toggleBar() {
    this._editSchedularBarService.toggleEditBar({
      id: this.schedularId,
      notificationId: this.notificationId,
      flag: false,
    });
  }
  onSubmit() {}
}
