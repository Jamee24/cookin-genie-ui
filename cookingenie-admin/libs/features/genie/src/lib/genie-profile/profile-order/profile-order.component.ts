/* eslint-disable @typescript-eslint/no-explicit-any */
import { Component, Input, OnChanges, OnDestroy, QueryList, ViewChildren } from '@angular/core';
import { Router } from '@angular/router';
import { OrderViewSidebarService, SlideInOutAnimation, DefaultPageSize, EditOrderImageService, OrderService } from '@cookingenie/utility';
import { PopoverDirective } from 'ngx-bootstrap/popover';
import { ToastrService } from 'ngx-toastr';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import * as _ from 'lodash-es';

@Component({
  selector: 'app-profile-order',
  templateUrl: './profile-order.component.html',
  styleUrls: ['../profile.scss'],
  animations: [SlideInOutAnimation],
})
export class ProfileOrderComponent implements OnChanges, OnDestroy {

  @ViewChildren(PopoverDirective) popovers!: QueryList<PopoverDirective>;
  @Input() InputGenieId: any;
  @Input() completedOrderFilter: any;
  @Input() canceledOrderFilter: any;
  @Input() upcomingOrderFilter: any;
  @Input() manageGenieTabId: any;
  orderStatus = {};
  trFlag = -1;
  orderViewBar = false;
  addOrderImageBar = false;
  genieOrders = [];
  paging = { totalRecords: 0 };
  previousPage = 1;
  genieId = 0;
  filter: any = {
    OrderStatus: { Completed: false, Canceled: false, UpComing: false },
    OrderId: null,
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
  public hasAdvancePaymentModalVisible = false;
  public requestAdvancePaymentData = null;
  public visibleComboDishIndex = '';
  public dietaryCollection = [];
  public viewMore = false;
  public pagingDisabled = false;
  public addressInstructionFlag = -1;
  public tempAddressInstruction: any;
  public tempOrignalAddressInstruction: any;
  public hasSaveInstruction = false;
  private updateInstructionModel: any = { id: null, instruction: '' };
  private ngUnsubscribe$ = new Subject<void>();

  constructor(
    private editOrderImageService: EditOrderImageService,
    private orderViewSidebarService: OrderViewSidebarService,
    private orderService: OrderService,
    private _router: Router,
    private alertService: ToastrService,
  ) {
    this.orderViewSidebarService.orderViewSubjectObs.subscribe(
      (f) => (this.orderViewBar = f.flag)
    );
    this.editOrderImageService.addOrderImageObs.subscribe(
      (f) => (this.addOrderImageBar = f.flag)
    );
  }


  ngOnChanges(): void {
    this.genieId = this.InputGenieId;
    this.filter.genieId = this.genieId;
    this.getOrders();
  }

  getOrders(): void {
    this.filter.OrderStatus = {
      Completed: this.completedOrderFilter,
      Canceled: this.canceledOrderFilter,
      UpComing: this.upcomingOrderFilter,
    };
    this.filter.OrderId = null;
    this.filter.CustomerName = '';
    this.filter.FromDate = null;
    this.filter.Todate = null;
    this.filter.Status = null;
    this.filter.GenieId = this.genieId;
    this.orderService.getOrderList(this.filter).subscribe((result) => {
      this.dataList = result?.data;
      this.genieOrders = result?.data?.collection;
      this.pagingDisabled = false;
    });
  }

  sort(sortBy: any): void {
    let _this = this;
    if (sortBy === _this.filter.sortBy) {
      _this.filter.reverse = !_this.filter.reverse;
    } else {
      _this.filter.sortBy = sortBy;
      _this.filter.reverse = false;
    }
    _this.getOrders();
  }

  showSubItem(ind: any): void {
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

  toggleTrFun(ind: any): void {
    this.trFlag = ind;
  }

  viewOrderDetail(customerId: any, orderId: any): void {
    this.orderViewSidebarService.toggleEditBar({
      orderId: orderId,
      customerId: customerId,
      flag: true,
    });
  }

  openOrderImageBar(orderId: any): void {
    this.editOrderImageService.toggleEditOrderImageBar({
      orderId: orderId,
      flag: true,
    });
  }

  customerProfile(customerId: any): void {
    this._router.navigate(['/Customerprofile', customerId]);
  }

  requestAdvancePayment(item: any): void {
    this.hasAdvancePaymentModalVisible = true;
    this.requestAdvancePaymentData = item;
    document.body.classList.add('overflow-hidden');
  }

  closeAsideComponent(event: any): void {
    if (event.isClose) {
      this.hasAdvancePaymentModalVisible = false;
      document.body.classList.remove('overflow-hidden');
    }
    if (event.apiCalled) {
      this.getOrders();
    }
  }

  onShownAddressInstruction(instruction: any): void {
    this.hasSaveInstruction = false;
    this.tempOrignalAddressInstruction = _.cloneDeep(instruction);
    this.tempAddressInstruction = _.cloneDeep(instruction);
  }
  onHideAddressInstruction(item: any): void {
    if (!this.hasSaveInstruction) {
      item.addressInstruction = this.tempOrignalAddressInstruction;
      this.hasSaveInstruction = false;
    }
  }
  // editAddressInstruction(index: number): void {
  //   this.addressInstructionFlag = index;
  // }
  updateAddressInstruction(order:any): void {
    if (this.tempAddressInstruction) {
      this.hasSaveInstruction = true;
      order.addressInstruction = this.tempAddressInstruction;
      this.updateInstructionModel.id = order.orderId;
      this.updateInstructionModel.instruction = this.tempAddressInstruction;
      this.orderService.updateAddressInstruction(this.updateInstructionModel)
        .pipe(takeUntil(this.ngUnsubscribe$))
        .subscribe(() => {
          this.alertService.success('Address instruction successfully updated');
          this.addressInstructionFlag = -1;
        });
      this.hideAllPopover();
    } else {
      this.alertService.error('Please provide instruction');
    }
  }
  hideAllPopover(): void {
    this.popovers.forEach((popover: PopoverDirective) => {
      popover.hide();
    });
  }

  viewAllCombo(index: number, jIndex: number): void {
    this.visibleComboDishIndex =
      this.visibleComboDishIndex == 'elem_' + index + jIndex
        ? ''
        : 'elem_' + index + jIndex;
  }

  ngOnDestroy(): void {
    this.ngUnsubscribe$.next();
    this.ngUnsubscribe$.complete();
  }
}
