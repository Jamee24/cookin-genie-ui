import { DatePipe } from '@angular/common';
import { ViewChild } from '@angular/core';
import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { DisbursementService } from '@cookingenie/utility';
import { DisbursementComponent } from './disbursement/disbursement.component';
@Component({
  selector: 'app-all-disbursement',
  templateUrl: './all.disbursement.component.html',
  styleUrls: ['./all.disbursement.component.scss'],
})
export class AllDisbursementComponent implements OnInit {
  public hasActiveTabIndex = 1;
  public hasOrdersTabHide = false;
  public filterModel = {} as any;
  private ngUnsubscribe$ = new Subject<void>();
  @Output() public dataListAll = new EventEmitter<any>();
  @ViewChild('pendingList') pendingList: DisbursementComponent;

  public dataList: any = null;
  constructor(
    private disbursementService: DisbursementService,
    private datePipe: DatePipe
  ) {}
  GetSummary() {}
  ngOnInit(): void {
    this.OnNoFileter();
    //this.GetDisburementDetails();
  }
  OnNoFileter() {
    this.filterModel.PerPage = 10;
    this.filterModel.Page = 1;
    this.filterModel.GropuBy = 2;
    this.filterModel.StatusId = 10;
    var date = new Date();
    this.filterModel.EndDate = this.datePipe.transform(
      date.setDate(date.getDate()),
      'MM/dd/yyyy HH:mm'
    );
    this.filterModel.StartDate = this.datePipe.transform(
      date.setDate(date.getDate() - 0),
      'MM/dd/yyyy HH:mm'
    );
    this.filterModel.OrderNo = null;
    this.filterModel.SearchByName = '';
  }
  navTabChange(index: number): void {
    this.hasActiveTabIndex = index;
    sessionStorage.setItem('genieProfilActiveTabIndex', index.toString());
    if (index == 1) {
      this.filterModel.StatusId = 10;
    } else if (index == 2) {
      this.filterModel.StatusId = 11;
    } else if (index == 3) {
      this.filterModel.StatusId = 17;
    }
    this.filterModel.OrderNo = null;
    this.filterModel.SearchByName = '';
    this.filterModel.Page = 1;
    this.GetDisburementDetails();
  }
  getDataFilter(_value) {
    if (_value.date != null) {
      this.filterModel.StartDate = this.datePipe.transform(
        _value.date[0],
        'MM/dd/yyyy'
      );
      this.filterModel.EndDate = this.datePipe.transform(
        _value.date[1],
        'MM/dd/yyyy'
      );
    } else {
      var date = new Date();
      this.filterModel.EndDate = this.datePipe.transform(
        date.setDate(date.getDate()),
        'MM/dd/yyyy'
      );
      this.filterModel.StartDate = this.datePipe.transform(
        date.setDate(date.getDate() - _value.day),
        'MM/dd/yyyy'
      );
    }

    if (this.hasActiveTabIndex != 1) {
      this.GetDisburementDetails();
      this.dataListAll.emit(this.dataList);
    } else {
      if (this.pendingList) {
        this.pendingList.GetDisburementDetails();
      }
    }
  }
  GetDisburementDetails() {
    this.disbursementService
      .GetDisbursementDetail(this.filterModel)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((result) => {
        this.dataList = result.data;
      });
  }

  onFilterChange(event: any): void {
    this.dataList = event;
  }
  onPageChange(event) {
    this.filterModel.Page = event;
    this.GetDisburementDetails();
  }
}
