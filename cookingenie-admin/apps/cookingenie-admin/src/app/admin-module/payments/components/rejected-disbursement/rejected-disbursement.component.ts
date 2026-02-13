import { Component, Input, OnChanges, OnInit } from '@angular/core';
import { AnyRecord } from 'dns';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import {
  DisburseToPayeeModel,
} from '../../models/disbursement.model';
import { DisbursementService } from '@cookingenie/utility';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
@Component({
  selector: 'app-rejected-disbursement',
  templateUrl: './rejected-disbursement.component.html',
  //   styleUrls: ['./completed-disbursement.component.scss']
  styles: [
    `
      .ag_filterBlock {
        display: grid;
        grid-template-columns: 1fr auto;
        grid-template-rows: auto;
        grid-column-gap: 20px;
        align-items: center;
        margin-bottom: 20px;
      }
      p {
        font-weight: 500;
        color: #545e62;
        font-size: 15px;
      }
    `,
  ],
})
export class RejectedDisbursementComponent implements OnInit,OnChanges {
  @Input() public dataList: any;
  trFlag = -1;
  private ngUnsubscribe$ = new Subject<void>();
  public filterModel = {} as any;
  public pagingDisabled: boolean = false;

  constructor(
    private disbursementService: DisbursementService,
    public dialog: MatDialog,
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
      this.filterModel.OrderNo = value;
      this.filterModel.SearchByName = "";
    }
    else {
      this.filterModel.SearchByName = value;
      this.filterModel.OrderNo = undefined;
    }
    this.filterModel.Page = 1;
    this.filterModel.StatusId = 17;
    this.GetDisburementDetails();
  }

  GetDisburementDetails() {
    this.disbursementService
      .GetDisbursementDetail(this.filterModel)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((result) => {
        this.dataList = result.data;
        this.pagingDisabled = false;
      });
  }

  loadPage(page: number): void {
    this.pagingDisabled = true;
    if (page != this.filterModel.Page) {
      this.filterModel.Page = page;
      this.GetDisburementDetails();
    }
  }
}
