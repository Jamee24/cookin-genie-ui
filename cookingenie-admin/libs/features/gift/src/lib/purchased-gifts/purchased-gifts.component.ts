import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { BsDatepickerConfig } from 'ngx-bootstrap/datepicker';
import { Observable, Subject, concat, of } from 'rxjs';
import { IFilterModel } from '@cookingenie/utility';
import { DatePipe } from '@angular/common';
import {
  takeUntil,
  debounceTime,
  distinctUntilChanged,
  switchMap,
  tap,
  catchError,
  map,
} from 'rxjs/operators';
import { OrderViewSidebarService, SlideInOutAnimation, GiftsManagementService, CouponService } from '@cookingenie/utility';

@Component({
  selector: 'app-purchased-gifts',
  templateUrl: './purchased-gifts.component.html',
  styleUrl: './purchased-gifts.component.scss',
  animations: [SlideInOutAnimation],
})
export class PurchasedGiftsComponent implements OnInit {
  public searchCode: any;
  // public hasAddGiftCertificateVisible = false;
  public giftCertificateId = 0;
  bsConfig: Partial<BsDatepickerConfig>;
  public filterModel = {} as IFilterModel;
  public purchaser$: Observable<any>;
  public purchaserInput$ = new Subject<string>();
  public searchQueryChanged: Subject<string> = new Subject<string>();
  public purchaserLoading = false;
  public previousPage = 1;
  public ngUnsubscribe$ = new Subject();
  public filters = {
    Page: 1,
    PerPage: 10,
    GiftCode: '',
    CreationFromDate: null,
    CreationToDate: null,
    ReceiverName: [],
    PurchaserId: [],
    UtilizationFromDate: null,
    UtilizationToDate: null,
    CertificateAmount: null,
    TemplateId: [],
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
  creationDate: any = null;
  utilizationDate: any = null;
  purchaser: any = null;
  receiver: any = null;
  public hasGiftTemplateModalVisible = false;
  public receivers$: Observable<any>;
  public hasNoGiftCertificateFound = false;
  public receiverInput$ = new Subject<string>();
  public gcCategoryList: any = [];
  public gcTemplateList: any = [];
  public categoryId: any = null;
  public templateFilter: any = [];
  public pagingDisabled: boolean = false;
  public hasGiftCategoryModalVisible = false;

  constructor(
    private datePipe: DatePipe,
    private couponService: CouponService,
    private giftsManagementService: GiftsManagementService,
    private orderViewSidebarService: OrderViewSidebarService,
    private cdr: ChangeDetectorRef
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
    this.loadPurchaser();
    this.getGCCategory();
    this.loadReceiver();
    this.getFreeGifList();
  }
  getGCCategory() {
    var gcCategorymodel = {
      Page: 1,
      PerPage: 200,
    };
    this.giftsManagementService
      .getGiftCategory(gcCategorymodel)
      .subscribe((result) => {
        this.gcCategoryList = result?.data?.collection;
      });
  }
  getGCTemplate(): void {
    this.giftsManagementService
      .getGCTemplateFilterByCategory(this.categoryId)
      .subscribe((result) => {
        this.gcTemplateList = result?.data;
      });
  }
  getFreeGifList(): void {
    this.giftsManagementService
      .getPurchasedGiftList(this.filters)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((result) => {
        this.freeGiftList = result?.data;
        if (this.freeGiftList.length > 0) {
          this.totalRecords = this.freeGiftList[0].totalRecord;
          this.getGiftDetail(this.freeGiftList[0]);
          this.pagingModel.currentPage = this.filters.Page;
          this.pagingModel.totalRecords = this.totalRecords;
          this.pagingModel.pageSize = 10;
        } else {
          this.freeGiftList = [];
          this.GiftDetailList = null;
          this.totalRecords = 0;
          this.freeGiftHeader = null;
          this.hasNoGiftCertificateFound = true;
        }
        this.pagingDisabled = false;
      });
  }

  getGiftDetail(freeGiftList): void {
    const param = { GiftCertificateId: freeGiftList.giftCertificateDetailId };
    this.GiftDetailId = freeGiftList.giftCertificateDetailId;
    this.giftsManagementService
      .getGiftUtilizationDetail(param)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((result) => {
        this.freeGiftHeader = this.freeGiftList.find(
          (x) =>
            x.giftCertificateDetailId === freeGiftList.giftCertificateDetailId
        );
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
          this.totalRemainingAmount = freeGiftList.giftPrice;
          this.totalOrdersAmount = 0;
        }
      });
  }

  searchByCode(text): void {
    this.searchQueryChanged.next(text);
  }

  viewOrderDetail(purchaserId, orderId): void {
    this.orderViewSidebarService.toggleEditBar({
      orderId: orderId,
      customerId: purchaserId,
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

  // openGiftCertificateModal(id: any) {
  //   this.hasAddGiftCertificateVisible = true;
  //   if (id > 0) {
  //     this.giftCertificateId = 1;
  //   } else {
  //     this.giftCertificateId = 0;
  //   }
  // }

  private loadPurchaser() {
    this.purchaser$ = concat(
      of([]),
      this.purchaserInput$.pipe(
        debounceTime(500),
        distinctUntilChanged(),
        tap(() => (this.purchaserLoading = true)),
        switchMap((term) =>
          this.couponService.searchCustomers(term).pipe(
            map((res: any) => (res && res.data) || []),
            catchError(() => of([])),
            tap(() => (this.purchaserLoading = false))
          )
        )
      )
    );
  }

  private loadReceiver() {
    this.receivers$ = concat(
      of([]),
      this.receiverInput$.pipe(
        debounceTime(500),
        distinctUntilChanged(),
        tap(() => (this.purchaserLoading = true)),
        switchMap((term) =>
          this.giftsManagementService.getReceiver({ searchInput: term }).pipe(
            map((res: any) => (res && res.data) || []),
            catchError(() => of([])),
            tap(() => (this.purchaserLoading = false))
          )
        )
      )
    );
  }

  closeAsideComponent(event): void {
    // this.hasAddGiftCertificateVisible = event.isClose;
    this.hasGiftTemplateModalVisible = event.isClose;
    this.hasGiftCategoryModalVisible = event.isClose;
    if (document.body.classList.contains('overflow-hidden')) {
      document.body.classList.remove('overflow-hidden');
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
    if (this.purchaser) {
      this.filters.PurchaserId = [];
      this.filters.PurchaserId = this.purchaser.map(({ value }) => value);
    } else {
      this.filters.PurchaserId = [];
      this.purchaser = null;
    }
    if (this.filters.TemplateId.length > 0) {
      this.filters.TemplateId.forEach((element) => {
        const result = this.gcTemplateList.filter((s) => s.id == element);
        if (result?.data) {
          this.templateFilter.push(result?.data[0]);
        }
      });
    } else {
      this.templateFilter = [];
    }
    if (this.receiver) {
      this.filters.ReceiverName = [];
      this.filters.ReceiverName = this.receiver.map(({ value }) => value);
    } else {
      this.filters.ReceiverName = [];
      this.receiver = null;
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
    this.filters.CertificateAmount = null;
    this.filters.CreationFromDate = null;
    this.filters.CreationToDate = null;
    this.filters.PurchaserId = [];
    this.filters.TemplateId = [];
    this.templateFilter = [];
    this.categoryId = null;
    this.filters.ReceiverName = [];
    this.filters.UtilizationFromDate = null;
    this.filters.UtilizationToDate = null;
    this.purchaser = null;
    this.receiver = null;
    this.creationDate = null;
    this.utilizationDate = null;
    this.getFreeGifList();
  }

  removePurchaserFilter(id): void {
    var index = this.filters.PurchaserId.map((x) => {
      return x;
    }).indexOf(id);
    this.filters.PurchaserId.splice(index, 1);

    var indexcust = this.purchaser
      .map((x) => {
        return x.value;
      })
      .indexOf(id);
    this.purchaser.splice(indexcust, 1);
    this.getFreeGifList();
  }

  removeTemplateFilter(id): void {
    // var index = this.filters.TemplateId.map(x => {
    //   return x;
    // }).indexOf(id);
    // this.filters.TemplateId.splice(index, 1);
    const tempIds = this.filters.TemplateId.filter((x) => x != id);
    this.filters.TemplateId = tempIds;

    const tempFilter = this.templateFilter.filter((x) => x.id != id);
    this.templateFilter = tempFilter;

    // const indexcust = this.templateFilter.map(x => {
    //   return x.value;
    // }).indexOf(id);
    // this.templateFilter.splice(indexcust, 1);
    this.getFreeGifList();
    this.cdr.detectChanges();
  }

  removeReceiverFilter(id): void {
    var index = this.filters.ReceiverName.map((x) => {
      return x;
    }).indexOf(id);
    this.filters.ReceiverName.splice(index, 1);

    var indexcust = this.receiver
      .map((x) => {
        return x.value;
      })
      .indexOf(id);
    this.receiver.splice(indexcust, 1);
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

  removeGiftUtilizationDateFilter(): void {
    this.filters.Page = 1;
    this.utilizationDate = null;
    this.filters.UtilizationFromDate = null;
    this.filters.UtilizationToDate = null;
    this.getFreeGifList();
  }

  openGiftCategoryModal(): void {
    this.hasGiftCategoryModalVisible = true;
    document.body.classList.add('overflow-hidden');
  }

  openGiftTemplateModal(event): void {
    if (event) {
      this.hasGiftCategoryModalVisible = false;
      if (document.body.classList.contains('overflow-hidden')) {
        document.body.classList.remove('overflow-hidden');
      }
      setTimeout(() => {
        this.hasGiftTemplateModalVisible = event;
        document.body.classList.add('overflow-hidden');
      }, 500);
    }
  }

  handleBackToCategory(event): void {
    if (event) {
      this.hasGiftTemplateModalVisible = false;
      if (document.body.classList.contains('overflow-hidden')) {
        document.body.classList.remove('overflow-hidden');
      }
      setTimeout(() => {
        this.openGiftCategoryModal();
      }, 700);
    }
  }

  ngOnDestroy(): void {
    this.ngUnsubscribe$.next(true);
    this.ngUnsubscribe$.complete();
  }
}

