import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges } from '@angular/core';
import { AnyRecord } from 'dns';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import {
  DisburseToPayeeModel,
} from '../../models/disbursement.model';
import { DisbursementService } from '@cookingenie/utility';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { DatePipe } from '@angular/common';
@Component({
  selector: 'app-completed-disbursement',
  templateUrl: './completed-disbursement.component.html',
  styleUrls: ['./completed-disbursement.component.scss'],
})
export class CompletedDisbursementComponent implements OnInit,OnChanges {
  @Input() public dataList: any;
  @Output() onPaginationChange = new EventEmitter<any>();
  //@Output() emitDisbursmentList = new EventEmitter<any>();
  trFlag = -1;
  private ngUnsubscribe$ = new Subject<void>();
  public filterModel = {} as any;
  public pagingDisabled: boolean = false;

  constructor(
    private disbursementService: DisbursementService,
    public dialog: MatDialog,
    private datePipe: DatePipe,
    private router: Router
  ) {}

  ngOnChanges(): void {
      this.filterModel.endDate = this.dataList?.filter.endDate;
      this.filterModel.startDate = this.dataList?.filter.startDate;
  }

  ngOnInit(): void {
    this.filterModel = this.dataList.filter;
  }

  genieProfile(genieId: any): void {
    this.router.navigate(['/genie/profile/', genieId]);
  }
  toggleTrFun(ind): void {
    this.trFlag = ind;
  }

  onSearch(value): void {
    if (parseFloat(value)) {
      this.filterModel.orderNo = value;
      this.filterModel.searchByName = "";
    }
    else {
      this.filterModel.searchByName = value;
      this.filterModel.orderNo = undefined;
    }
    this.filterModel.page = 1;
    this.filterModel.statusId = 11;
    this.GetDisburementDetails();
  }

  // onFilterChange(): void {
  //   this.filterModel.PerPage = this.dataList?.filter.perPage;
  //   this.filterModel.Page = this.dataList?.filter.page;
  //   this.filterModel.GropuBy = this.dataList?.filter.gropuBy;
  //   this.filterModel.StatusId = this.dataList?.filter.statusId;
  //   var date = new Date();
  //   this.filterModel.EndDate = this.dataList?.filter.endDate;
  //   this.filterModel.StartDate = this.dataList?.filter.startDate;
  // }

  GetDisburementDetails() {
    this.disbursementService
      .GetDisbursementDetail(this.filterModel)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((result) => {
        this.dataList = result.data;
      });
  }

  loadPage(page: number): void {
    this.pagingDisabled = true;
    if (page != this.filterModel.Page) {
      this.filterModel.Page = page;
      this.onPaginationChange.emit(page);
      setTimeout(() => {
        this.pagingDisabled = false;
      }, 1000);
      // this. GetDisburementDetails();
    }
  }
}
