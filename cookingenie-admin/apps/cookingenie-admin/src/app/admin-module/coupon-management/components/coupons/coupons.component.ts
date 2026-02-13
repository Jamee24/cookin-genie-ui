import { Component, OnInit, OnDestroy, ViewChild } from '@angular/core';
import { environment as env } from '@env/environment';
import { OrderViewSidebarService, DiscountTypes, ApplicationRuleType, SlideInOutAnimation, CouponService} from '@cookingenie/utility';
import { DatePipe } from '@angular/common';
import {
  debounceTime,
  distinctUntilChanged,
  takeUntil,
  switchMap,
  tap,
  catchError,
  take,
  map,
} from 'rxjs/operators';
import { concat, Observable, of, Subject } from 'rxjs';
import { BsDatepickerConfig } from 'ngx-bootstrap/datepicker/public_api';
import { ToastrService } from 'ngx-toastr';
import Swal from 'sweetalert2';
import { BsDropdownDirective } from 'ngx-bootstrap/dropdown';
declare global {
  interface Navigator {
    msSaveOrOpenBlob: (blobOrBase64: Blob | string, filename: string) => void;
  }
}

@Component({
  selector: 'app-coupons',
  templateUrl: './coupons.component.html',
  styleUrls: ['./coupons.component.scss'],
  animations: [SlideInOutAnimation],
})
export class CouponsComponent implements OnInit, OnDestroy {
  @ViewChild('appdropdown') appdropdown!: BsDropdownDirective;

  public filters = {
    Page: 1,
    PerPage: 10,
    Code: '',
    ApplicationRuleType: [],
    CreationFromDate: null,
    CreationToDate: null,
    PersonId: [],
    DiscountType: [],
    UtilizationFromDate: null,
    UtilizationToDate: null,
  };
  public webUIPath = '';
  public discountTypes = DiscountTypes;
  public overallDiscountedAmount = 0;
  public utilizedBy = 0;
  public totalOrders = 0;
  colorTheme = 'theme-dark-blue';
  bsConfig: Partial<BsDatepickerConfig>;
  public applicationRuleType = ApplicationRuleType;
  public couponList = [];
  public couponAppList = [];
  public couponHeader: any;
  public couponDetailList = [];
  public couponId: any;
  public couponEditId: any = '';
  public orderViewBar = false;
  public pagingModel = { pageSize: 10, totalRecords: 0, currentPage: 1 };
  public totalRecords = 0;
  public hasAddCouponVisible = false;
  public searchCode: any;
  public isActive: boolean;
  public previousPage = 1;
  options = [
    { text: 'One', value: 124 },
    { text: 'Two', value: 124 },
    { text: 'Three', value: 124 },
  ];
  couponAvaliblity: any = null;
  discountype: any = null;
  customer: any = null;
  creationDate: any = null;
  utilizationDate: any = null;
  public isEdited = false;
  public couponApplicabilityImages = [];
  public searchQueryChanged: Subject<string> = new Subject<string>();
  public people$: Observable<any>;
  public peopleInput$ = new Subject<string>();
  public peopleLoading = false;
  public ngUnsubscribe = new Subject();
  public DishList = [];
  public GenieList = [];
  public hasNoCouponFound = false;
  public qrCode: any;
  public pagingDisabled: boolean = false;

  constructor(
    private couponService: CouponService,
    private orderViewSidebarService: OrderViewSidebarService,
    private datePipe: DatePipe,
    private alertService: ToastrService
  ) {
    this.webUIPath = env.webUrl;
    this.orderViewSidebarService.orderViewSubjectObs
      .pipe(takeUntil(this.ngUnsubscribe))
      .subscribe((f) => (this.orderViewBar = f.flag));
    this.bsConfig = Object.assign(
      {},
      {
        containerClass: this.colorTheme,
        isAnimated: true,
        showWeekNumbers: false,
      }
    );
    this.searchQueryChanged
      .pipe(
        debounceTime(1000),
        distinctUntilChanged(),
        takeUntil(this.ngUnsubscribe)
      )
      .subscribe((res) => {
        this.filters.Code = res;
        this.getAllCoupons();
      });
  }

  ngOnInit(): void {
    this.getAllCoupons();
    this.loadPeople();
    this.getGenieDishList();
  }

  trackByFn(item: any) {
    return item;
  }

  getGenieDishList() {
    this.couponService
      .searchDishes()
      .pipe(takeUntil(this.ngUnsubscribe))
      .subscribe((result) => {
        this.DishList.push(result?.data);
      });
    this.couponService
      .searchGenies()
      .pipe(takeUntil(this.ngUnsubscribe))
      .subscribe((result) => {
        this.GenieList.push(result?.data);
      });
  }
  public downloadQRCode(cgCode) {
    const fileNameToDownload = cgCode;
    const base64Img =
      document.getElementsByClassName('qrcode')[0].children[0]['src'];
    fetch(base64Img)
      .then((res) => res.blob())
      .then((blob) => {
        // IE
        if (window.navigator && window.navigator.msSaveOrOpenBlob) {
          window.navigator.msSaveOrOpenBlob(blob, fileNameToDownload);
        } else {
          // Chrome
          const url = window.URL.createObjectURL(blob);
          const link = document.createElement('a');
          link.href = url;
          link.download = fileNameToDownload;
          link.click();
        }
      });
  }
  getAllCoupons(): void {
    this.couponService
      .getAllCoupons(this.filters)
      .pipe(takeUntil(this.ngUnsubscribe))
      .subscribe((result) => {
        this.couponList = result?.data;
        if (this.couponList.length > 0) {
          this.totalRecords = this.couponList[0].totalRecord;
          this.couponList.forEach((p) => {
            if (p.discountType == 1)
              p.discountValue = p.discountValue.toFixed(2);
          });
          if (this.isEdited) {
            let selectedObj = this.couponList.find(
              (x) => x.id === this.couponId
            );
            if (selectedObj != undefined) {
              this.getCouponDetail(selectedObj);
            } else {
              this.getCouponDetail(this.couponList[0]);
            }
          } else {
            this.getCouponDetail(this.couponList[0]);
          }
          this.pagingModel.currentPage = this.filters.Page;
          this.pagingModel.totalRecords = this.totalRecords;
          this.pagingModel.pageSize = 10;
        } else {
          this.couponList = [];
          this.couponDetailList = null;
          this.couponHeader = null;
          this.totalRecords = 0;
          this.hasNoCouponFound = true;
        }
        this.pagingDisabled = false;
      });
  }

  loadPage(page: number): void {
    this.pagingDisabled = true;
    if (page != this.filters.Page) {
      this.previousPage = page;
      this.filters.Page = page;
      this.getAllCoupons();
    }
  }

  getCouponDetail(firstCoupon: any): void {
    if (this.appdropdown) {
      this.appdropdown.isOpen = false;
    }
    this.couponHeader = firstCoupon;
    this.qrCode = this.webUIPath + 'c/' + this.couponHeader?.code;
    this.couponId = firstCoupon.id;
    this.isActive = firstCoupon.isActive;
    const param = { Id: firstCoupon.id };
    this.couponService
      .getCouponUtilizationDetail(param)
      .pipe(takeUntil(this.ngUnsubscribe))
      .subscribe((result) => {
        this.couponDetailList = result?.data?.collection;
        this.overallDiscountedAmount = result?.data?.totalDiscount;
        this.utilizedBy = result?.data?.distinctUtilizedByCount;
        this.totalOrders = result?.data?.distinctOrderCount;
      });
  }

  getCouponApplicableList(data): void {
    const param = { Id: data.id, ApplicableRuleType: data.applicationRuleType };
    this.couponAppList = [];
    this.couponApplicabilityImages = [];
    this.couponService
      .getCouponApplicableList(param)
      .pipe(takeUntil(this.ngUnsubscribe))
      .subscribe((result) => {
        this.couponAppList = result?.data;

        this.couponAppList.forEach((x) => {
          if (this.couponHeader.applicationRuleType == 2) {
            var dish = this.DishList[0].filter((d) => d.value == x.value);
            if (dish.length > 0) {
              this.couponApplicabilityImages.push(dish[0].imagePath);
            }
          } else if (this.couponHeader.applicationRuleType == 3) {
            var genie = this.GenieList[0].filter((g) => g.value == x.value);
            if (genie.length > 0) {
              this.couponApplicabilityImages.push(genie[0].imagePath);
            }
          }
        });
      });
  }

  getApplicabilityImage(item, type): void {
    if (type === 2) {
      this.couponService
        .getDishImage(item.value)
        .pipe(takeUntil(this.ngUnsubscribe))
        .subscribe((result) => {
          this.couponApplicabilityImages.push(result.data);
        });
    } else if (type === 3) {
      this.couponService
        .getGenieImage(item.value)
        .pipe(takeUntil(this.ngUnsubscribe))
        .subscribe((result) => {
          this.couponApplicabilityImages.push(result?.data);
        });
    }
  }

  changeStatus(couponId): void {
    this.couponService
      .changeStatus(couponId)
      .pipe(takeUntil(this.ngUnsubscribe))
      .subscribe((result) => {
        this.alertService.success('Status changed successfully');
        this.couponList.forEach((x) => {
          if (x.id == couponId) {
            x.isActive = !x.isActive;
          }
        });
      });
  }

  deleteCoupon(couponId): void {
    Swal.fire({
      allowOutsideClick: false,
      allowEscapeKey: false,
      title: 'Are you sure?',
      text: 'You want to delete the selected coupon',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'No',
      cancelButtonText: 'Yes',
      confirmButtonColor: '#AB4D21',
      cancelButtonColor: '#444F34',
    }).then((result) => {
      if (result.value) {
      } else if (result.dismiss === Swal.DismissReason.cancel) {
        const param = { Id: couponId };
        this.couponService
          .deleteCoupon(param)
          .pipe(takeUntil(this.ngUnsubscribe))
          .subscribe((result) => {
            this.alertService.success('Coupon deleted successfully');
            this.getAllCoupons();
          });
      }
    });
  }

  searchByCode(text): void {
    this.searchQueryChanged.next(text);
  }

  onChange(event): void {}

  clearFilter(): void {
    this.filters.Page = 1;
    this.filters.ApplicationRuleType = [];
    this.filters.Code = '';
    this.filters.CreationFromDate = null;
    this.filters.CreationToDate = null;
    this.filters.DiscountType = [];
    this.filters.PersonId = [];
    this.filters.UtilizationFromDate = null;
    this.filters.UtilizationToDate = null;
    this.customer = null;
    this.discountype = null;
    this.couponAvaliblity = null;
    this.creationDate = null;
    this.utilizationDate = null;
    this.getAllCoupons();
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
    if (this.discountype) {
      this.filters.DiscountType = [];
      this.filters.DiscountType.push(this.discountype);
    } else {
      this.filters.DiscountType = [];
      this.discountype = null;
    }
    if (this.couponAvaliblity) {
      this.filters.ApplicationRuleType = [];
      this.filters.ApplicationRuleType.push(this.couponAvaliblity);
    } else {
      this.filters.ApplicationRuleType = [];
      this.couponAvaliblity = null;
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
    this.getAllCoupons();
  }

  removeDiscountType(): void {
    this.filters.Page = 1;
    this.filters.DiscountType = [];
    this.discountype = null;
    this.getAllCoupons();
  }

  removeCouponAvaliblity(): void {
    this.filters.Page = 1;
    this.filters.ApplicationRuleType = [];
    this.couponAvaliblity = null;
    this.getAllCoupons();
  }

  removeCouponCreationDateFilter(): void {
    this.filters.Page = 1;
    this.filters.CreationFromDate = null;
    this.filters.CreationToDate = null;
    this.creationDate = null;
    this.getAllCoupons();
  }

  removeCouponUtilizationDateFilter(): void {
    this.filters.Page = 1;
    this.utilizationDate = null;
    this.filters.UtilizationFromDate = null;
    this.filters.UtilizationToDate = null;
    this.getAllCoupons();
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
    this.getAllCoupons();
  }

  viewOrderDetail(customerId, orderId): void {
    this.orderViewSidebarService.toggleEditBar({
      orderId: orderId,
      customerId: customerId,
      flag: true,
    });
  }

  addNewCoupon(value: any): void {
    if (value == '') {
      this.isEdited = false;
    } else {
      this.isEdited = true;
    }

    this.couponEditId = value;
    this.hasAddCouponVisible = !this.hasAddCouponVisible;
  }

  closeAsideComponent(event): void {
    if (event.apiCalled) {
      this.isEdited = true;
      this.getAllCoupons();
    } else {
      this.isEdited = false;
    }
    this.hasAddCouponVisible = event.isClose;
  }

  // LOAD CUSTOMER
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
      this.utilizationDate = null;
    } else if (type === 2) {
      this.creationDate = null;
    }
  }

  onOpenChange(data: boolean): void {
    if (!data) {
      this.couponAppList = [];
      this.couponApplicabilityImages = [];
    }
  }

  // DESTROY EVENT
  ngOnDestroy(): void {
    this.ngUnsubscribe.unsubscribe();
    // document.getElementById('matDrawerContainer').classList.remove('whiteBg');
  }
}
