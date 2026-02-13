import { Component, OnInit, OnDestroy } from '@angular/core';
import { BsDatepickerConfig } from 'ngx-bootstrap/datepicker';
import { Observable, Subject, concat, of } from 'rxjs';
import {
  takeUntil,
  debounceTime,
  distinctUntilChanged,
  tap,
  switchMap,
  catchError,
  map,
} from 'rxjs/operators';
import { DatePipe } from '@angular/common';
import { OrderViewSidebarService, IFilterModel, GiftsManagementService, CouponService, PrintGiftCertificateBarService, SlideInOutAnimation  } from '@cookingenie/utility';

@Component({
  selector: 'app-promotion-gifts',
  templateUrl: './promotion-gifts.component.html',
  styleUrl: './promotion-gifts.component.scss',
  animations: [SlideInOutAnimation],
})
export class PromotionGiftsComponent implements OnInit, OnDestroy {
  public searchCode: any;
  public hasAddGiftCertificateVisible = false;
  public hasAssignGiftCertificateVisible = false;
  public giftCertificateId: any;
  bsConfig: Partial<BsDatepickerConfig>;
  public filterModel = {} as IFilterModel;
  public people$: Observable<any>;
  public peopleInput$ = new Subject<string>();
  public searchQueryChanged: Subject<string> = new Subject<string>();
  public peopleLoading = false;
  public previousPage = 1;
  public ngUnsubscribe$ = new Subject();
  public filters = {
    Page: 1,
    PerPage: 10,
    GiftCode: '',
    AllocationType: null,
    CreationFromDate: null,
    CreationToDate: null,
    PersonId: [],
    UtilizationFromDate: null,
    UtilizationToDate: null,
    CertificateAmount: null,
  };
  public freeGiftList = [];
  public totalRecords: number = 0;
  public GiftDetailList = [];
  public GiftDetailId: any;
  public pagingModel = { pageSize: 10, totalRecords: 0, currentPage: 1 };
  public freeGiftHeader: any;
  public orderViewBar = false;
  public overallUtilizationAmount = 0;
  public totalRemainingAmount = 0;
  public totalOrdersAmount = 0;
  public giftCertificateDetailId: any;
  creationDate: any = null;
  utilizationDate: any = null;
  customer: any = null;
  printBar = false;
  customersList;
  public hasNoGiftCertificateFound = false;
  public pagingDisabled: boolean = false;

  constructor(
    private printGiftCertificateBarService: PrintGiftCertificateBarService,
    private datePipe: DatePipe,
    private couponService: CouponService,
    private giftsManagementService: GiftsManagementService,
    private orderViewSidebarService: OrderViewSidebarService
  ) {
    this.orderViewSidebarService.orderViewSubjectObs
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((f) => (this.orderViewBar = f.flag));
    this.bsConfig = Object.assign(
      {},
      {
        containerClass: 'theme-dark-blue',
        isAnimated: true,
        showWeekNumbers: false,
      }
    );
    this.printGiftCertificateBarService.printGiftCertificateObs
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((f) => (this.printBar = f.flag));
    this.searchQueryChanged
      .pipe(
        debounceTime(1000),
        distinctUntilChanged(),
        takeUntil(this.ngUnsubscribe$)
      )
      .subscribe((res) => {
        this.filters.GiftCode = res;
        this.getFreeGifList();
      });
  }

  ngOnInit(): void {
    this.loadPeople();
    this.getFreeGifList();
    //this.searchCustomers();
  }

  getFreeGifList(): void {
    this.giftsManagementService
      .getFreeGiftList(this.filters)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((result) => {
        this.freeGiftList = result?.data;
        if (this.freeGiftList.length > 0) {
          this.totalRecords = this.freeGiftList[0].totalRecord;
          if (this.giftCertificateId != null) {
            let selectedObj = this.freeGiftList.find(
              (x) => x.giftCertificateId === this.giftCertificateId
            );
            if (selectedObj != undefined) {
              this.getGiftDetail(selectedObj.giftCertificateDetailId);
            } else {
              this.getGiftDetail(this.freeGiftList[0].giftCertificateDetailId);
            }
          } else {
            this.getGiftDetail(this.freeGiftList[0].giftCertificateDetailId);
          }
          this.pagingModel.currentPage = this.filters.Page;
          this.pagingModel.totalRecords = this.totalRecords;
          this.pagingModel.pageSize = 10;
        } else {
          this.freeGiftList = [];
          this.GiftDetailList = null;
          this.totalRecords = 0;
          this.hasNoGiftCertificateFound = true;
        }
        this.pagingDisabled = false;
      });
  }

  getGiftDetail(giftCertificateId): void {
    const param = { GiftCertificateId: giftCertificateId };
    this.GiftDetailId = giftCertificateId;

    this.giftsManagementService
      .getGiftUtilizationDetail(param)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((result) => {
        this.freeGiftHeader = this.freeGiftList.find(
          (x) => x.giftCertificateDetailId === giftCertificateId
        );
        this.giftCertificateDetailId =
          this.freeGiftHeader.giftCertificateDetailId;
        if (result?.data?.length > 0) {
          this.GiftDetailList = result?.data;
          this.overallUtilizationAmount = 0;
          this.totalRemainingAmount = 0;
          this.totalOrdersAmount = 0;
          this.GiftDetailList.forEach(
            (a) => (this.overallUtilizationAmount += a.consumedAmount)
          );
          this.totalRemainingAmount =
            this.freeGiftHeader.giftPrice - this.overallUtilizationAmount;
          this.totalOrdersAmount = result?.data?.length;
        } else {
          this.GiftDetailList = [];
          this.overallUtilizationAmount = 0;
          this.totalRemainingAmount = this.freeGiftHeader.giftPrice;
          this.totalOrdersAmount = 0;
        }
      });
  }

  searchByCode(text): void {
    this.searchQueryChanged.next(text);
  }

  viewOrderDetail(customerId, orderId): void {
    this.orderViewSidebarService.toggleEditBar({
      orderId: orderId,
      customerId: customerId,
      flag: true,
    });
  }

  loadPage(page: number): void {
    this.pagingDisabled = true;
    if (page != this.filters.Page) {
      this.previousPage = page;
      this.filters.Page = page;
      this.getFreeGifList();
    }
  }

  openGiftCertificateModal(id: any) {
    this.hasAddGiftCertificateVisible = true;
    if (id != null) {
      this.giftCertificateId = id;
    } else {
      this.giftCertificateId = null;
    }
  }

  openAssignGiftCertificateModal(id: any) {
    this.hasAssignGiftCertificateVisible = true;
    this.giftCertificateId = id;
  }

  private loadPeople() {
    this.people$ = concat(
      of([]),
      this.peopleInput$.pipe(
        debounceTime(500),
        distinctUntilChanged(),
        tap(() => (this.peopleLoading = true)),
        switchMap((term) =>
          this.couponService.searchCustomers(term).pipe(
            map((res: any) => (res && res.data) || []),
            catchError(() => of([])),
            tap(() => (this.peopleLoading = false))
          )
        )
      )
    );
  }

  closeAsideComponent(event): void {
    this.hasAddGiftCertificateVisible = event.isClose;
    this.hasAssignGiftCertificateVisible = event.isClose;
    this.printBar = event.isClose;
    if (event.apiCalled) {
      this.getFreeGifList();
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

  clearDateFilter(type): void {
    if (type === 1) {
      this.filterModel.creationDate = null;
    } else if (type === 2) {
      this.filterModel.utilizationDate = null;
    }
  }

  trackByFn(item: any) {
    return item;
  }

  searchParam(): void {
    this.filters.Page = 1;
    if (this.customer) {
      this.filters.PersonId = [];
      this.filters.PersonId = this.customer.map(({ value }) => value);
    } else {
      this.filters.PersonId = [];
      this.customer = null;
    }

    if (this.creationDate) {
      this.filters.CreationFromDate = this.datePipe.transform(
        this.creationDate[0],
        'MM/dd/yyyy'
      );
      this.filters.CreationToDate = this.datePipe.transform(
        this.creationDate[1],
        'MM/dd/yyyy'
      );
    } else {
      this.filters.CreationFromDate = null;
      this.filters.CreationToDate = null;
    }
    if (this.utilizationDate) {
      this.filters.UtilizationFromDate = this.datePipe.transform(
        this.utilizationDate[0],
        'MM/dd/yyyy'
      );
      this.filters.UtilizationToDate = this.datePipe.transform(
        this.utilizationDate[1],
        'MM/dd/yyyy'
      );
    } else {
      this.filters.UtilizationFromDate = null;
      this.filters.UtilizationToDate = null;
    }
    this.getFreeGifList();
  }

  clearFilter(): void {
    this.filters.Page = 1;
    this.filters.GiftCode = '';
    this.filters.AllocationType = null;
    this.filters.CertificateAmount = null;
    this.filters.CreationFromDate = null;
    this.filters.CreationToDate = null;
    this.filters.PersonId = [];
    this.filters.UtilizationFromDate = null;
    this.filters.UtilizationToDate = null;
    this.customer = null;
    this.creationDate = null;
    this.utilizationDate = null;
    this.getFreeGifList();
  }

  removeCustomerFilter(id): void {
    var index = this.filters.PersonId.map((x) => {
      return x;
    }).indexOf(id);
    this.filters.PersonId.splice(index, 1);

    var indexcust = this.customer
      .map((x) => {
        return x.value;
      })
      .indexOf(id);
    this.customer.splice(indexcust, 1);
    this.getFreeGifList();
  }

  removeGiftCreationDateFilter(): void {
    this.filters.Page = 1;
    this.filters.CreationFromDate = null;
    this.filters.CreationToDate = null;
    this.creationDate = null;
    this.getFreeGifList();
  }

  removeGiftPrice(): void {
    this.filters.Page = 1;
    this.filters.CertificateAmount = null;
    this.getFreeGifList();
  }

  removeGiftAllocation(): void {
    this.filters.Page = 1;
    this.filters.AllocationType = null;
    this.getFreeGifList();
  }

  removeGiftUtilizationDateFilter(): void {
    this.filters.Page = 1;
    this.utilizationDate = null;
    this.filters.UtilizationFromDate = null;
    this.filters.UtilizationToDate = null;
    this.getFreeGifList();
  }
  openTogglePrintCertificate(giftDetail): void {
    this.printGiftCertificateBarService.toggleEditBar({
      amount: giftDetail.giftPrice,
      name: giftDetail.name,
      validTill: giftDetail.validTill,
      giftCode: giftDetail.giftCode,
      flag: true,
      giftId: giftDetail.giftCertificateId,
      giftDetailId: giftDetail.giftCertificateDetailId,
      status: giftDetail.assignedStatus,
    });
  }

  isNumber(value): boolean {
    return !isNaN(Number(value));
  }

  ngOnDestroy(): void {
    this.printBar = false;
    this.orderViewBar = false;

    this.ngUnsubscribe$.next(true);
    this.ngUnsubscribe$.complete();
    this.printGiftCertificateBarService.toggleEditBar({});
  }
}
