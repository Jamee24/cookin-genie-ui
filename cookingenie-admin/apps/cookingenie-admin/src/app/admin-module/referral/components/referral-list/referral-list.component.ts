import { DatePipe } from '@angular/common';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { Guid } from 'guid-typescript';
import { BsDatepickerConfig } from 'ngx-bootstrap/datepicker';
import { Subject, takeUntil } from 'rxjs';
import { debounceTime, distinctUntilChanged } from 'rxjs/operators';
import { OrderViewSidebarService, SlideInOutAnimation } from '@cookingenie/utility';
import { IReferralModel, IReferralStatsModel } from '../../model/referral';
import { ReferralService } from '../../services/referral.service';

@Component({
  selector: 'app-referral-list',
  templateUrl: './referral-list.component.html',
  styleUrls: ['./referral-list.component.scss'],
  animations: [SlideInOutAnimation],
})
export class ReferralListComponent implements OnInit, OnDestroy {
  public referralModel = {} as IReferralModel;
  public bsConfig: Partial<BsDatepickerConfig>;
  public referralType = 1;
  public currentYear = new Date().getFullYear();
  public referralCollection = [];
  public selectedItem = null;
  public referralStatsModel = {} as IReferralStatsModel;
  public referralLedgerCollection = [];
  public referralEarningCollection = [];
  public referralStatsDateRange = null;
  public referralRequestDateRange = null;
  public refRangeError = false;
  public refCashRangeError = false;
  public filterReferralRange = [null, null];
  public filterReferralCashRange = [null, null];
  public pagingModel = null;
  public pagingModelLedger = null;
  public pagingModelEarning = null;
  private ngUnsubscribe$ = new Subject<void>();
  private txtQueryChanged: Subject<string> = new Subject<string>();
  public hasOrderDetailViewVisible = false;
  public orderNo = 0;
  public orderId = '';
  public isAnonymous = false;
  previousPage = 1;
  public pagingDisabled: boolean = false;
  public ledgerPagingDisabled: boolean = false;
  public earningPagingDisabled: boolean = false;

  constructor(
    private referralService: ReferralService,
    private datePipe: DatePipe,
    private orderViewSidebarService: OrderViewSidebarService,
  ) {
    this.txtQueryChanged
      .pipe(debounceTime(1000), distinctUntilChanged())
      .subscribe((res) => {
        // if (res) {
        this.applyFilter();
        // }
      });

    this.referralStatsModel.cgCash = 0;
    this.referralStatsModel.referralCompletedCount = 0;
    this.referralStatsModel.referralCount = 0;
    this.referralStatsModel.referralOrderCount = 0;
  }

  ngOnInit(): void {
    this.referralModel.page = 1;
    this.referralModel.perPage = 10;
    this.referralModel.searchKey = '';
    this.referralModel.emailSearch = '';
    this.referralModel.statsFromDate = null;
    this.referralModel.statsToDate = null;
    this.referralModel.statsYear = this.currentYear;
    this.referralModel.referralMin = null;
    this.referralModel.referralMax = null;
    this.referralModel.referralCashMin = null;
    this.referralModel.referralCashMax = null;
    this.referralModel.referralRequestFromDate = null;
    this.referralModel.referralRequestToDate = null;
    this.bsConfig = Object.assign(
      {},
      {
        containerClass: 'theme-dark-blue',
        isAnimated: true,
        showWeekNumbers: false,
      }
    );
    this.getReferralList();
  }

  getReferralList(): void {
    this.referralModel.emailSearch = this.referralModel.searchKey;
    this.referralService
      .GetReferralList(this.referralModel)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((res) => {
        if (res && res.data) {
          this.referralStatsModel = res.data.collection.referralStats;

          this.referralCollection = res.data.collection.referralUserList;
          this.pagingModel = res.data.pagingModel;
          if (this.referralCollection && this.referralCollection.length > 0) {
            this.selectedItem = this.referralCollection[0];
            if (this.selectedItem.userId == Guid.EMPTY) {
              this.getreferralEarningAnonymous(
                this.selectedItem.referralCode,
                1
              );
              this.referralType = 2;
              this.isAnonymous = true;
            } else {
              this.getReferralLedger(this.selectedItem.userId, 1);
              this.isAnonymous = false;
            }
          } else {
            this.selectedItem = null;
            this.referralLedgerCollection = [];
            this.referralEarningCollection = [];
          }
        }
        this.pagingDisabled = false;
      });
  }

  getReferralLedger(userId, page = 1): void {
    const payload = {
      page: page,
      perPage: 10,
      userId: userId,
    };
    this.referralService
      .GetReferralLedger(payload)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((res) => {
        if (res && res.data) {
          this.referralLedgerCollection = res.data.collection;
          this.pagingModelLedger = res.data.pagingModel;
        }
        this.ledgerPagingDisabled = false;
      });
  }

  getreferralEarning(userId, page = 1): void {
    const payload = {
      page: page,
      perPage: 10,
      userId: userId,
    };
    this.referralService
      .GetReferralEarning(payload)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((res) => {
        if (res && res.data) {
          this.referralEarningCollection = res.data.collection;
          this.pagingModelEarning = res.data.pagingModel;
        }
        this.earningPagingDisabled = false;
      });
  }

  loadReferralDetail(item): void {
    this.selectedItem = item;
    if (this.selectedItem.userId == '00000000-0000-0000-0000-000000000000') {
      this.getreferralEarningAnonymous(this.selectedItem.referralCode, 1);
      this.referralType = 2;
      this.isAnonymous = true;
    } else {
      this.getReferralLedger(this.selectedItem.userId, 1);
      this.referralType = 1;
      this.isAnonymous = false;
    }
  }

  validateMinMaxRange(event, rangeType, type): void {
    if (type === 1) {
      if (rangeType == 'min') {
        this.refRangeError = (
          Number(event) >= Number(this.filterReferralRange[1])
            ? Number(this.filterReferralRange[1])
            : 0
        )
          ? true
          : false;
      }
      if (rangeType == 'max') {
        this.refRangeError = (
          Number(event) <= Number(this.filterReferralRange[0])
            ? Number(this.filterReferralRange[0])
            : 0
        )
          ? true
          : false;
      }
    }
    if (type === 2) {
      if (rangeType == 'min') {
        this.refCashRangeError = (
          Number(event) >= Number(this.filterReferralCashRange[1])
            ? Number(this.filterReferralCashRange[1])
            : 0
        )
          ? true
          : false;
      }
      if (rangeType == 'max') {
        this.refCashRangeError = (
          Number(event) <= Number(this.filterReferralCashRange[0])
            ? Number(this.filterReferralCashRange[0])
            : 0
        )
          ? true
          : false;
      }
    }
  }

  datePickerhandler(type): void {
    if (type == 'onHidden') {
      // if (this.referralRequestDateRange) {
      //   this.referralModel.referralRequestFromDate = this.datePipe.transform(this.referralRequestDateRange[0], 'MM/dd/yyyy');
      //   this.referralModel.referralRequestToDate = this.datePipe.transform(this.referralRequestDateRange[1], 'MM/dd/yyyy');
      // } else {
      //   this.referralModel.referralRequestFromDate = null;
      //   this.referralModel.referralRequestToDate = null;
      // }
    }
  }

  clearDateFilter(type): void {
    if (type === 1) {
      this.referralStatsDateRange = null;
      this.referralModel.statsFromDate = null;
      this.referralModel.statsToDate = null;
      this.applyFilter();
    }
    if (type === 2) {
      this.referralRequestDateRange = null;
      this.referralModel.referralRequestFromDate = null;
      this.referralModel.referralRequestToDate = null;
    }
  }

  applyFilter(): void {
    if (this.referralRequestDateRange) {
      this.referralModel.referralRequestFromDate = this.datePipe.transform(
        this.referralRequestDateRange[0],
        'MM/dd/yyyy'
      );
      this.referralModel.referralRequestToDate = this.datePipe.transform(
        this.referralRequestDateRange[1],
        'MM/dd/yyyy'
      );
    } else {
      this.referralModel.referralRequestFromDate = null;
      this.referralModel.referralRequestToDate = null;
    }
    if (this.filterReferralRange[0] && this.filterReferralRange[1]) {
      this.referralModel.referralMin = Number(this.filterReferralRange[0]);
      this.referralModel.referralMax = Number(this.filterReferralRange[1]);
    } else {
      this.referralModel.referralMin = null;
      this.referralModel.referralMax = null;
    }
    if (this.filterReferralCashRange[0] && this.filterReferralCashRange[1]) {
      this.referralModel.referralCashMin = Number(
        this.filterReferralCashRange[0]
      );
      this.referralModel.referralCashMax = Number(
        this.filterReferralCashRange[1]
      );
    } else {
      this.referralModel.referralCashMin = null;
      this.referralModel.referralCashMax = null;
    }
    setTimeout(() => {
      this.getReferralList();
    }, 100);
  }

  removeDateFilter(): void {
    this.referralRequestDateRange = null;
    // this.referralModel.referralRequestFromDate = null;
    // this.referralModel.referralRequestToDate = null;
    this.applyFilter();
  }

  removeReferralRangeFilter(type): void {
    if (type === 1) {
      this.filterReferralRange = [null, null];
      this.referralModel.referralMin = null;
      this.referralModel.referralMax = null;
      this.applyFilter();
    }
    if (type === 2) {
      this.filterReferralCashRange = [null, null];
      this.referralModel.referralCashMin = null;
      this.referralModel.referralCashMax = null;
      this.applyFilter();
    }
  }

  clearFilter(): void {
    this.filterReferralRange = [null, null];
    this.filterReferralCashRange = [null, null];
    this.referralRequestDateRange = null;
    this.applyFilter();
  }

  referralHandler(type): void {
    this.referralType = type;
    if (type === 1) {
      this.getReferralLedger(this.selectedItem.userId, 1);
    }
    if (type === 2) {
      if (this.selectedItem.userId == '00000000-0000-0000-0000-000000000000') {
        this.getreferralEarningAnonymous(this.selectedItem.referralCode, 1);
      } else {
        this.getreferralEarning(this.selectedItem.userId, 1);
      }
    }
  }

  getShortName(fullName) {
    return fullName != null
      ? fullName
          .split(' ')
          .map((n) => n[0])
          .join('')
      : '';
  }

  searchChanged(event): void {
    this.txtQueryChanged.next(event);
  }

  applyYearFiler(type): void {
    if (type == 'last') {
      this.referralModel.statsYear = this.currentYear - 1;
    } else {
      this.referralModel.statsYear = this.currentYear;
    }
    setTimeout(() => {
      this.applyFilter();
    }, 0);
  }

  onStatsDateChange(event): void {
    if (event) {
      this.referralModel.statsFromDate = this.datePipe.transform(
        this.referralStatsDateRange[0],
        'MM/dd/yyyy'
      );
      this.referralModel.statsToDate = this.datePipe.transform(
        this.referralStatsDateRange[1],
        'MM/dd/yyyy'
      );
      this.applyFilter();
    }
  }

  loadLedgerPage(event): void {
    this.ledgerPagingDisabled = true;
    this.getReferralLedger(this.selectedItem.userId, event);
  }

  loadEarningPage(event): void {
    this.earningPagingDisabled = true;
    this.getreferralEarning(this.selectedItem.userId, event);
  }

  showOrderDetailViewComponent(orderNo: any): void {
    this.hasOrderDetailViewVisible = !this.hasOrderDetailViewVisible;
    this.orderNo = orderNo;
    // this.orderViewSidebarService.toggleEditBar({orderId, customerId, flag: true});
  }

  closeAsideComponent(event): void {
    if (event) {
      this.hasOrderDetailViewVisible = false;
    }
  }

  get checkFilterFormHasValue(): boolean {
    if (
      this.referralRequestDateRange ||
      (this.filterReferralRange[0] && this.filterReferralRange[1]) ||
      (this.filterReferralCashRange[0] && this.filterReferralCashRange[1])
    ) {
      return true;
    } else {
      return false;
    }
  }

  getreferralEarningAnonymous(referralCode, page = 1): void {
    const payload = {
      page: page,
      perPage: 10,
      referralCode: referralCode,
    };
    this.referralService
      .GetReferralEarningAnonymous(payload)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((res) => {
        if (res && res.data) {
          this.referralEarningCollection = res.data.collection;
          this.pagingModelEarning = res.data.pagingModel;
        }
      });
  }
  loadPage(page: number): void {
    this.pagingDisabled = true;
    if (page != this.referralModel.page) {
      this.previousPage = page;
      this.referralModel.page = page;
      this.getReferralList();
    }
  }
  ngOnDestroy(): void {
    this.ngUnsubscribe$.next();
    this.ngUnsubscribe$.complete();
  }
}
