import { Component, Input, OnChanges } from '@angular/core';
import { DefaultPageSize, popupsize, ConfirmationDialogService, OrderViewSidebarService, SlideInOutAnimation, OrderService} from '@cookingenie/utility';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { OrderUpdateService } from '../sidebar/orderupdate.service';
@Component({
  selector: 'app-customer-profile-order',
  templateUrl: './customer-profile-order.component.html',
  styleUrls: ['./profile.scss'],
  animations: [SlideInOutAnimation],
})
export class CustomerProfileOrderComponent implements OnChanges {
  @Input('InputCustomerId') customerId;
  orderStatus = {};
  trFlag = -1;
  orderBar = false;
  genieOrders = [];
  paging = { totalRecords: 0 };
  previousPage = 1;
  orderViewBar = false;
  filter: any = {
    OrderStatus: { Completed: false, Canceled: false, UpComing: false },
    OrderId: null,
    CustomerId: null,
    GenieId: null,
    CustomerName: '',
    FromDate: null,
    Todate: null,
    Status: null,
    PerPage: DefaultPageSize,
    Page: 1,
    SortBy: '',
    Reverse: false,
  };
  visibleIndex = -1;
  dataList: any;
  public hasRescheduleModalVisible = false;
  public rescheduleOrderData = null;
  public visibleComboDishIndex: string = '';
  public dietaryCollection = [];
  public viewMore = false;
  public pagingDisabled:boolean = false;

  constructor(
    private orderViewSidebarService: OrderViewSidebarService,
    public dialog: MatDialog,
    private orderUpdateService: OrderUpdateService,
    private orderService: OrderService,
    private _router: Router,
    private confirmationDialogService: ConfirmationDialogService,
    private _alertService: ToastrService
  ) {
    this.orderUpdateService.orderSubjectObs.subscribe(
      (f) => (this.orderBar = f.flag)
    );
    this.orderViewSidebarService.orderViewSubjectObs.subscribe(
      (f) => (this.orderViewBar = f.flag)
    );
  }

  ngOnChanges(): void {
    this.getOrders();
  }

  getOrders(): void {
    this.filter.OrderStatus = {
      Completed: false,
      Canceled: false,
      UpComing: false,
    };
    this.filter.OrderId = null;
    this.filter.CustomerName = '';
    this.filter.FromDate = null;
    this.filter.Todate = null;
    this.filter.Status = null;
    this.filter.GenieId = null;
    this.filter.CustomerId = this.customerId;
    this.orderService.getOrderList(this.filter).subscribe((result) => {
      this.dataList = result?.data;
      this.genieOrders = result?.data.collection;
      this.pagingDisabled = false;
    });
  }

  sort(sortBy): void {
    let _this = this;
    if (sortBy === _this.filter.sortBy) {
      _this.filter.reverse = !_this.filter.reverse;
    } else {
      _this.filter.sortBy = sortBy;
      _this.filter.reverse = false;
    }
    _this.getOrders();
  }

  showSubItem(ind) {
    if (this.visibleIndex === ind) {
      this.visibleIndex = -1;
    } else {
      this.visibleIndex = ind;
    }
  }

  loadPage(page: number): void {
    this.pagingDisabled = true;
    if (page != this.filter.Page) {
      this.previousPage = page;
      this.filter.Page = page;
      this.getOrders();
    }
  }

  toggleTrFun(ind): void {
    this.trFlag = ind;
  }

  viewOrderDetail(customerId, orderId): void {
    this.orderViewSidebarService.toggleEditBar({
      orderId: orderId,
      customerId: customerId,
      flag: true,
    });
  }

  genieProfile(genieId): void {
    this._router.navigate(['/genie/profile/', genieId]);
  }

  cancel(orderId, userId): void {
    this.confirmationDialogService
      .confirm(
        'Cancel',
        'Are you sure to cancel the selected order?',
        'Yes',
        'No',
        popupsize,
        true
      )
      .then((confirmed) => this.ConfirmedYes(confirmed, orderId, userId))
      .catch(() =>{});
  }

  ConfirmedYes(userInput, orderId, userId): void {
    if (userInput) {
      this.orderService.cancelOrder(orderId, userId).subscribe((result) => {
        this.getOrders();
        this._alertService.success('Order Cancelled Successfully.');
      });
    }
  }

  updateOrder(item): void {
    // this.orderUpdateService.toggleEditBar({ basketHeaderId: basketHeaderId, flag: true });
    this.hasRescheduleModalVisible = true;
    this.rescheduleOrderData = item;
    document.body.classList.add('overflow-hidden');
  }

  closeAsideComponent(event): void {
    if (event.isClose) {
      this.hasRescheduleModalVisible = false;
      document.body.classList.remove('overflow-hidden');
    }
    if (event.apiCalled) {
      this.getOrders();
    }
  }
  viewAllCombo(index: number, jIndex: number): void {
    this.visibleComboDishIndex =
      this.visibleComboDishIndex == 'elem_' + index + jIndex
        ? ''
        : 'elem_' + index + jIndex;
  }
}
