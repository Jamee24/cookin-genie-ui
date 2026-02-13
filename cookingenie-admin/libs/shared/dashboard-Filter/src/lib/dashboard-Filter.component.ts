/* eslint-disable @typescript-eslint/no-explicit-any */
import { Component, OnInit, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

import { FormGroup, FormBuilder, ReactiveFormsModule, FormsModule } from '@angular/forms';
import {
  debounceTime,
  distinctUntilChanged,
} from 'rxjs/operators';
import { BsDatepickerConfig, BsDatepickerModule } from 'ngx-bootstrap/datepicker';

@Component({
  selector: 'app-dashboard-filter',
  standalone: true,
  imports: [CommonModule, FormsModule, BsDatepickerModule, ReactiveFormsModule],
  templateUrl: './dashboard-Filter.component.html',
  styleUrl: './dashboard-Filter.component.scss',
})
export class DashboardFilterComponent implements OnInit {
  dFilter!: FormGroup;
  colorTheme = 'theme-dark-blue bottomRightContainer';
  bsConfig: Partial<BsDatepickerConfig>;
  flag = false;
  @Output('dboardFilter') _dboardFilter = new EventEmitter<any>();
  constructor(private _fb: FormBuilder) {
    this.bsConfig = Object.assign(
      {},
      {
        containerClass: this.colorTheme,
        isAnimated: true,
        showWeekNumbers: false,
      }
    );
  }
  ngOnInit() {
    this.setForm();
    this.sendData();
  }
  setForm() {
    this.dFilter = this._fb.group({
      day: ['0'],
      date: [null],
    });
    this.rxjsFun();
  }

  resetForm() {
    this.setForm();
    if (this.flag) {
      this.sendData();
    }
  }

  rxjsFun() {
    this.dFilter.get('date').valueChanges.subscribe((data) => {
      if (data != null) {
        this.dFilter.get('day').setValue(null, { emitEvent: false });
      }
    });
    this.dFilter.get('day').valueChanges.subscribe((data) => {
      if (data != null) {
        this.dFilter.get('date').setValue(null, { emitEvent: false });
      }
    });
    this.dFilter.valueChanges
      .pipe(debounceTime(100), distinctUntilChanged())
      .subscribe((data) => {
        this.sendData();
        this.flag = true;
      });
  }

  sendData() {
    this._dboardFilter.emit(this.dFilter.value);
    this.flag = false;
  }
}
