import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
// import { MatLegacyDialog as MatDialog } from '@angular/material/legacy-dialog';
import { MatDialog } from '@angular/material/dialog';
import { DefaultPageSize, OrderViewSidebarService, SlideInOutAnimation, EditCustomerService, CustomerService, EditProfileBarService } from '@cookingenie/utility';
import { Router } from '@angular/router';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { ToastrService } from 'ngx-toastr';
import { BsDatepickerConfig } from 'ngx-bootstrap/datepicker';
import { FilterSearchComponent } from '@cookingenie/filter-search';

@Component({
  selector: 'app-customers',
  templateUrl: './customers.component.html',
  styleUrls: ['./customers.component.scss'],
  animations: [SlideInOutAnimation],
})
export class CustomersComponent implements OnInit, OnDestroy {
  @ViewChild('filterSearchComponent') filterSearchComponent!: FilterSearchComponent;
  genieList = [];
  searchText = '';
  flag: boolean = false;
  orderViewBar: boolean = false;
  PageNumber: number = 1;
  dataList: any;
  paging = { totalRecords: 0 };
  previousPage: number = 1;
  flagBar: boolean = false;
  editCustomerBar: boolean = false;
  addFoodPreferenceBar: boolean = false;
  addKitchenBar: boolean = false;
  filter: any = {
    customerName: '',
    phone: '',
    email: '',
    city: '',
    orderCount: null,
    lastOrderNo: null,
    lastLoginDate: '',
    page: 1,
    perPage: 10,
  };
  public hasEditCustomerVisible = false;
  public hasCreateCustomerVisible = false;
  public customerEditData: any = null;
  public ngUnsubscribe$ = new Subject();
  public pagingDisabled = false;
  public lastLogin: string | null = null;
  public city: string = '';
  public orderNo: string | null = null;
  public orderCount: number | null = null;
  bsConfig!: Partial<BsDatepickerConfig>;

  constructor(
    private editCustomerService: EditCustomerService,
    private orderViewSidebarService: OrderViewSidebarService,
    public dialog: MatDialog,
    private customerService: CustomerService,
    private router: Router,
    private editProfileBarService: EditProfileBarService,
    private alertService: ToastrService
  ) {
    this.editProfileBarService.editBarObs.subscribe(
      (f) => (this.flagBar = f.flag)
    );
    this.orderViewSidebarService.orderViewSubjectObs.subscribe(
      (f) => (this.orderViewBar = f.flag)
    );
    this.editCustomerService.customerEditSubjectObs.subscribe(
      (f) => (this.editCustomerBar = f.flag)
    );
    this.editCustomerService.addKitchenSubjectObs.subscribe(
      (f) => (this.addKitchenBar = f.flag)
    );
    this.bsConfig = {
      dateInputFormat: 'MM/DD/YYYY',
      maxDate: new Date(),
      showWeekNumbers: false,
      isAnimated: true,
    };
  }

  ngOnInit(): void {
    this.getCustomers(this.filter);
  }

  getCustomers(payload): void {
    this.customerService.getCustomers(payload).subscribe((result) => {
      if (result.data) {
        this.dataList = result.data;
        this.pagingDisabled = false;
      }
    })
  }

  searchParam(): void {
    if(this.city || this.orderCount || this.orderNo || this.lastLogin) {
      this.filter.page = 1;
      if(this.city) {
        this.filter.city = '';
        this.filter.city = this.city;
      } else {
        this.filter.city = '';
        this.city = '';
      }
      if(this.orderCount) {
        this.filter.orderCount = null;
        this.filter.orderCount = this.orderCount;
      } else {
        this.filter.orderCount = null;
        this.orderCount = null;
      }
      if(this.orderNo) {
        this.filter.lastOrderNo = null;
        this.filter.lastOrderNo = this.orderNo;
      } else {
        this.filter.lastOrderNo = null;
        this.orderNo = null;
      }
      if(this.lastLogin) {
        this.lastLogin = this.formatDateString(new Date(this.lastLogin));
        this.filter.lastLoginDate = '';
        this.filter.lastLoginDate = this.lastLogin;
      } else {
        this.filter.lastLoginDate = '';
        this.lastLogin = null;
      }
      this.getCustomers(this.filter);
    }
  }

  removeCity(): void {
    this.filter.page = 1;
    this.filter.city = '';
    this.city = '';
    this.getCustomers(this.filter);
  }

  removeOrderCount(): void {
    this.filter.page = 1;
    this.filter.orderCount = null;
    this.orderCount = null;
    this.getCustomers(this.filter);
  }

  removeOrderNo(): void {
    this.filter.page = 1;
    this.filter.lastOrderNo = null;
    this.orderNo = null;
    this.getCustomers(this.filter);
  }

  removeLastLoginDate(): void {
    this.filter.page = 1;
    this.filter.lastLoginDate = '';
    this.lastLogin = '';
    this.getCustomers(this.filter);
  }

  formatDateString(date: Date): string {
    // const date = new Date(dateString);
    const day = ("0" + date.getDate()).slice(-2);
    const month = ("0" + (date.getMonth() + 1)).slice(-2);
    const year = date.getFullYear()
    return `${month}/${day}/${year}`;
  }

  clearDateFilter(): void {
    this.lastLogin = '';
  }

  clearFilter(): void {
    if(this.filter.city || this.filter.orderCount || this.filter.lastOrderNo || this.filter.lastLoginDate) {
      this.filter.page = 1;
      this.filter.perPage = 10;
      this.filter.city = '';
      this.filter.orderCount = null;
      this.filter.lastOrderNo = null;
      this.filter.lastLoginDate = '';
      this.getCustomers(this.filter);
    }
    this.city = '';
    this.orderCount = null;
    this.orderNo = null;
    this.lastLogin = '';
  }

  customerProfile(customerId): void {
    this.router.navigate(['/Customerprofile', customerId]);
  }
  loadPage(page: number): void {
    this.pagingDisabled = true;
    if (page != this.filter.Page) {
      this.previousPage = page;
      this.filter.Page = page;
      this.getCustomers(this.filter);
    }
  }
  toggleBar(): void {
    this.editProfileBarService.toggleEditBar({
      id: this.filter,
      flag: true,
      edit: 'searchCustomer',
    });
  }
  viewOrderDetail(customerId, orderId): void {
    this.orderViewSidebarService.toggleEditBar({
      orderId: orderId,
      customerId: customerId,
      flag: true,
    });
  }
  edit(data): void {
    this.hasEditCustomerVisible = !this.hasEditCustomerVisible;
    this.customerEditData = data;
    document.body.classList.add('overflow-hidden');
  }
  addcustomer(): void {
    this.hasCreateCustomerVisible = !this.hasCreateCustomerVisible;
    document.body.classList.add('overflow-hidden');
  }
  closeAsideComponent(event): void {
    if (event.apiCalled) {
      this.getCustomers(this.filter);
      setTimeout(() => {
        this.getCustomers(this.filter);
      }, 1000);
    }
    this.hasEditCustomerVisible = event.isClose;
    this.hasCreateCustomerVisible = event.isColse;
    document.body.classList.remove('overflow-hidden');
  }

  addKitchen(customerId): void {
    this.editCustomerService.toggleEditKitchenBar({
      customerId: customerId,
      flag: true,
    });
  }

  sendAutoGeneratedPassword(customerId, customerEmail): void {
    this.customerService
      .changePasswordForCustomerByAdmin(customerId)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((result) => {
        if (result.data) {
          var message =
            'System Generated Password has been sent to the ' +
            customerEmail +
            ' successfully!';
          this.alertService.success(message);
        }
      });
  }

  onSearch(value): void {
    if (value === '') {
      this.filter.customerName = '';
      this.filter.email = '';
      this.filter.phone = '';
      if (this.filterSearchComponent) {
        this.filterSearchComponent.clearSearchValue();
      }
    } else {
      if (value.includes('@')) {
        this.filter.email = value;
        this.filter.phone = '';
        this.filter.customerName = '';
      } else if (!isNaN(value)) {
        this.filter.phone = value;
        this.filter.customerName = '';
        this.filter.email = '';
      } else {
        this.filter.customerName = value;
        this.filter.phone = '';
        this.filter.email = '';
      }
    }
    this.filter.Page = 1;
    this.getCustomers(this.filter);
  }

  onFilter(value): void {
    if (value.Action == 'Submit') {
      this.filter.RegistrationDate = value.RegistrationDate;
      this.filter.Channel = value.Channel;
      this.filter.GiftCertificateID = value.GiftCertificateID;
      this.filter.ZipCode = value.zipCode;
      this.filter.OrderCount = value.OrderCount;
      this.filter.Page = 1;
      this.customerService.setCustomerList(this.filter);
    } else {
      this.filter = {
        CustomerName: '',
        Phone: '',
        Channel: null,
        Email: '',
        GiftCertificateID: 0,
        Pet: false,
        OrderCount: null,
        OrderCost: 0,
        RegistrationDate: null,
        OrderRangeDate: null,
        PerPage: DefaultPageSize,
        Page: 1,
        SortBy: '',
        Reverse: false,
      };
      this.customerService.setCustomerList(this.filter);
    }
  }

  generateCSV(): void {
    this.customerService
      .generateCustomerCsvReport(this.filter)
      .subscribe((result) => {
        window.open(result.data);
      });
  }

  ngOnDestroy(): void {
    document.body.classList.remove('overflow-hidden');
    this.ngUnsubscribe$.next(true);
    this.ngUnsubscribe$.complete();
  }
}
