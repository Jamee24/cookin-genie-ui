import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { AnyRecord } from 'dns';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import {
  DisburseToPayeeModel,
  UpdateDisbursementDetailModel,
} from '../../models/disbursement.model';
import { DisbursementService } from '@cookingenie/utility';
import { MatDialog } from '@angular/material/dialog';
import { ToastrService } from 'ngx-toastr';
import { Router } from '@angular/router';
import { DatePipe } from '@angular/common';
@Component({
  selector: 'app-disbursement',
  templateUrl: './disbursement.component.html',
  styleUrls: ['./disbursement.component.scss'],
})
export class DisbursementComponent implements OnInit {
  public decimalAccept = 2;
  //@Input() dataList : any;
  @Input() filterModel: any;
  @Output() emitDisbursmentList = new EventEmitter<any>();
  enableEdit = false;
  enableEditIndex = null;
  totalAmount: number;
  trFlag = -1;
  previousPage = 1;
  isMultipleDisburement = true;
  singlePay = false;
  disburementItems: any = [];
  public updateDisbursementDetailModel = {} as UpdateDisbursementDetailModel;
  public disburseToPayeeModel = {} as DisburseToPayeeModel;
  // dataList: any;
  private ngUnsubscribe$ = new Subject<void>();
  //public pendingFilterModel = {} as AdminDisbursementFilter;
  public dataList: any = null;
  public pagingDisabled: boolean = false;

  constructor(
    private disbursementService: DisbursementService,
    private alertService: ToastrService,
    private datePipe: DatePipe,
    public dialog: MatDialog,
    private router: Router
  ) {}
  genieProfile(genieId: any): void {
    this.router.navigate(['/genie/profile/', genieId]);
  }
  ngOnInit(): void {
    // this.OnNoFileter();
    //this.pendingFilterModel = this.filterModel;
    this.GetDisburementDetails();
  }

  onFilterChange(): void {
    this.filterModel.PerPage = this.dataList?.filter.perPage;
    this.filterModel.Page = this.dataList?.filter.page;
    this.filterModel.GropuBy = this.dataList?.filter.gropuBy;
    this.filterModel.StatusId = this.dataList?.filter.statusId;
    var date = new Date();
    this.filterModel.EndDate = this.dataList?.filter.endDate;
    this.filterModel.StartDate = this.dataList?.filter.startDate;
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
  }

  UpdateTotalValue(
    cgCommission,
    miscAmount,
    orderAmount,
    disburseFor,
    advanceAmount
  ) {
    if (cgCommission === '' || miscAmount === '') {
      this.alertService.error('Value can not be blank');
      return false;
    }
    if (disburseFor == 2) {
      this.totalAmount = advanceAmount;
    } else {
      this.totalAmount =
        orderAmount - cgCommission - miscAmount - advanceAmount;
    }
    this.updateDisbursementDetailModel.CGCommission = cgCommission;
    this.updateDisbursementDetailModel.MiscellaneousAmount = miscAmount;
  }
  SaveDetails(item) {
    this.updateDisbursementDetailModel.DisbursementAmount = this.totalAmount;
    this.updateDisbursementDetailModel.DisbursementId = item.disbursementId;
    this.updateDisbursementDetailModel.OrderDisbursementId =
      item.orderDisbursementId;
    this.updateDisbursementDetailModel.OrderNo = item.orderNo;
    this.updateDisbursementDetailModel.PayeeId = item.payeeId;
    this.updateDisbursementDetailModel.TotalPayAmount = this.totalAmount;
    this.disbursementService
      .UpdateDisbursementDetails(this.updateDisbursementDetailModel)
      .subscribe(
        (result) => {
          if (result.data == true) {
            this.GetDisburementDetails();
            this.alertService.success('Success !!!');
          }
        },
        (err) => {
          this.alertService.error(
            'Error on saving the details, Please check correct the values and try again.'
          );
        }
      );
    this.enableEdit = false;
  }
  OnItemSelect(values: any, disburementId, isPayoutAccountAdded) {
    if (!isPayoutAccountAdded) {
      this.alertService.error('Bank Account Not Added for Genie');
      values.currentTarget.checked = false;
      return false;
    }
    if (values.currentTarget.checked) {
      this.disburementItems.push(disburementId);
    } else {
      const index: number = this.disburementItems.indexOf(disburementId);
      if (index !== -1) {
        this.disburementItems.splice(index, 1);
      }
    }
    if (this.disburementItems.length > 1) {
      this.isMultipleDisburement = false;
      this.singlePay = true;
    } else {
      this.isMultipleDisburement = true;
      this.singlePay = false;
    }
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
    this.filterModel.StatusId = 10;
    this.GetDisburementDetails();
  }

  GetDisburementDetails() {
    this.disbursementService
      .GetDisbursementDetail(this.filterModel)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((result) => {
        this.dataList = result.data;
        this.emitDisbursmentList.emit(this.dataList);
        this.pagingDisabled = false;
      });
  }


  CheckPayoutAccount(isPayoutAccountAdded) {
    if (!isPayoutAccountAdded) {
      this.alertService.error('Bank Account Not Added for Genie');
      return false;
    }
  }
  PaySingle(disbursementId, isPayoutAccountAdded, taxInfoSubmitted) {
    if (!isPayoutAccountAdded) {
      this.alertService.error('Bank Account Not Added for Genie');
      return false;
    }
    //if (!taxInfoSubmitted) {
    //  this.alertService.error('Please update the tax information to get the order payment in your account');
    //  return false;
    //}
    this.disburementItems.push(disbursementId);
    this.Pay();
  }
  Pay() {
    if (this.disburementItems.length > 0) {
      this.disburseToPayeeModel.DisbursementId = this.disburementItems;
      this.disbursementService
        .PayToGenie(this.disburseToPayeeModel)
        .pipe(takeUntil(this.ngUnsubscribe$))
        .subscribe((result) => {
          if (result.data == true) {
            this.GetDisburementDetails();
            this.alertService.success('Payment Processed');
          } else {
            this.alertService.error('Failed To Disburse The Amount');
          }
        });
      this.AfterPay();
    } else {
      return false;
    }
  }
  AfterPay() {
    this.isMultipleDisburement = true;
    this.singlePay = false;
    this.disburementItems = [];
  }
  enableEditMethod(e, i) {
    this.enableEdit = true;
    this.enableEditIndex = i;
  }
  Reject(disbursementId) {
    this.disbursementService.RejectDisbursement(disbursementId).subscribe(
      (result) => {
        if (result.data == true) {
          this.GetDisburementDetails();
          this.alertService.success('Advance Payement Request Rejected');
        } else {
          this.alertService.error('Failed To Rejected Payment Request');
        }
      },
      (err) => {
        this.alertService.error('Failed To Rejected Payment Request');
      }
    );
  }
  loadPage(page: number): void {
    this.pagingDisabled = true;
    if (page != this.filterModel.Page) {
      this.previousPage = page;
      this.filterModel.Page = page;
      this.GetDisburementDetails();
    }
  }
}
