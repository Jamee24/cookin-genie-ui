import { Component, OnDestroy, OnInit, QueryList, ViewChild, ViewChildren } from '@angular/core';
import { DatePipe } from '@angular/common';
import { ToastrService } from 'ngx-toastr';
import { ActivatedRoute, Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { OrderUpdateService } from '../customer-profile/sidebar/orderupdate.service';
import { IOrders, OrderService, OrderType, Media, ManageOrderService, OrderViewSidebarService, DefaultPageSize, popupsize, SlideInOutAnimation, ConfirmationDialogService } from '@cookingenie/utility';
import { Guid } from 'guid-typescript';
import { finalize, takeUntil, Subject } from 'rxjs';
import { PopoverDirective } from 'ngx-bootstrap/popover';
import * as _ from 'lodash-es';
@Component({
  selector: 'app-all-orders',
  templateUrl: './all-orders.component.html',
  styleUrls: ['./all-orders.component.scss'],
  animations: [SlideInOutAnimation],
})
export class AllOrdersComponent implements OnInit, OnDestroy {
  @ViewChildren(PopoverDirective) popovers!: QueryList<PopoverDirective>;
  @ViewChild('instructionPop') instructionPop!: PopoverDirective;
  @ViewChild('dietaryInstructionPop') dietaryInstructionPop!: PopoverDirective;
  @ViewChild('addressInstructionPop') addressInstructionPop!: PopoverDirective;
  public ordersData: IOrders[] = [];
  public totalOrdersRecords = 0;
  public orderPaging = {
    currentPag: 1,
    pageSize: DefaultPageSize,
    totalRecords: 0
  };
  private filter: any = {
    OrderId: null,
    CustomerName: '',
    FromDate: null,
    Todate: null,
    CookingFromDate: null,
    CookingToDate: null,
    Status: null,
    IsAcknowledged:null,
    Mode: null,
    PerPage: DefaultPageSize,
    Page: 1,
    SortBy: '',
    Reverse: false,
  };
  orderBar = false;
  orderViewBar = false;
  previousPage = 1;
  updateInstructionModel: any = { Id: null, Instruction: '' };
  updateDietaryModel: any = { Id: null, Instruction: '' };
  visibleIndex = -1;
  trFlag = -1;
  addressInstructionFlag = -1;
  dietaryInstructionFlag = -1;
  public hasRescheduleModalVisible = false;
  public customerId = '';
  public hasChangeModalVisible = false;
  public rescheduleOrderData = {} as IOrders;
  public orderData = {} as IOrders;
  public hasOrderModalVisible = false;
  public changeGenieOrderData = {} as IOrders;
  public tempOrignalInstruction: any;
  public tempInstruction: any;
  public tempDietaryInstruction: any;
  public tempOrignalDietaryInstruction: any;
  public tempAddressInstruction: any;
  public tempOrignalAddressInstruction: any;
  public hasSaveInstruction = false;
  public OrderNumber: any = null;
  public chatOrder = {} as IOrders;
  public chatSessionId = '';

  // Proceed To Pay Variables
  public hasProceedToPay = false;
  public orderModel = {
    amount: 0,
    genieName: '',
    genieId: Guid.EMPTY,
    customerAddress: '',
    orderId: Guid.EMPTY,
    orderNo: 0,
    cardInfo: {
      stripeCardId: '',
      stripeCustomerId: '',
      cardNo: '',
      cardAmount: 0,
    },
    couponInfo: {
      couponId: Guid.EMPTY,
      couponDiscount: 0,
      couponCode: '',
    },
    giftInfo: {
      giftCardId: Guid.EMPTY,
      giftCardDiscount: 0,
      giftCode: '',
    },
    cgWalletInfo: {
      amount: 0,
    },
  };
  public orderDetail = null;
  public creditCardList: any = [];
  public visibleComboDishIndex: string = '';

  public hasTipComponentVisible = false;
  public tipDetail: any;
  public orderTipAmout = 0;
  public orderTipDetail: any = null;
  public hasViewChatSidebarVisible = false;
  private ngUnsubscribe$ = new Subject<void>();
  public viewMore = false;
  public orderList = null;
  public isLoaded: boolean = false;
  public pagingDisabled: boolean = false;

  constructor(
    private orderViewSidebarService: OrderViewSidebarService,
    private alertService: ToastrService,
    private confirmationDialogService: ConfirmationDialogService,
    private orderUpdateService: OrderUpdateService,
    public dialog: MatDialog,
    private orderService: OrderService,
    private datePipe: DatePipe,
    private router: Router,
    private media: Media,
    private manageOrderService: ManageOrderService,
    private route: ActivatedRoute
  ) {
    this.orderUpdateService.orderSubjectObs.subscribe((f) => (this.orderBar = f.flag))
    this.orderViewSidebarService.orderViewSubjectObs.subscribe((f) => (this.orderViewBar = f.flag));
    this.route.params.pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((params: any) => {
        if (params['orderNo']) {
          this.OrderNumber = params['orderNo'];
        }
      });
  }
  ngOnInit(): void {
    this.filter.OrderId = this.OrderNumber;
    this.getOrders();
  }
  onSearch(value): void {
    this.filter.OrderId = null;
    this.filter.CustomerName = '';
    this.filter.FromDate = null;
    this.filter.Todate = null;
    this.filter.CookingFromDate = null;
    this.filter.CookingToDate = null;
    this.filter.Status = null;
    this.filter.IsAcknowledged=null;
    this.filter.Mode = null;
    this.filter.Page = 1;
    if (parseFloat(value)) {
      this.filter.OrderId = value;
    } else {
      this.filter.CustomerName = value;
    }
    this.getOrders();
  }

  onFilter(value): void {
    this.filter.OrderId = null;
    this.filter.CustomerName = '';
    this.filter.FromDate = null;
    this.filter.Todate = null;
    this.filter.Status = null;
    this.filter.IsAcknowledged=null;
    this.filter.Mode = null;
    this.filter.CookingFromDate = null;
    this.filter.CookingToDate = null;
    this.filter.Page = 1;
    if (value.FromDate != null) {
      this.filter.FromDate = this.datePipe.transform(
        value.FromDate,
        'MM/dd/yyyy HH:mm'
      );
    }
    if (value.Todate != null) {
      this.filter.Todate = this.datePipe.transform(
        value.Todate,
        'MM/dd/yyyy HH:mm'
      );
    }
    if (value.CookingFromDate != null) {
      this.filter.CookingFromDate = this.datePipe.transform(
        value.CookingFromDate,
        'MM/dd/yyyy HH:mm'
      );
    }
    if (value.CookingToDate != null) {
      this.filter.CookingToDate = this.datePipe.transform(
        value.CookingToDate,
        'MM/dd/yyyy HH:mm'
      );
    }
    if (value.Status != null) {
      this.filter.Status = value.Status;
    }
    if (value.Mode != null) {
      this.filter.Mode = value.Mode;
    }
    if(value.ackStatus!=null){
      this.filter.IsAcknowledged=value.ackStatus;
    }
    this.trFlag = -1;
    this.getOrders();
  }
  getOrders(): void {
    this.orderService.getAllOrders(this.filter).pipe(takeUntil(this.ngUnsubscribe$)).subscribe((result) => {
      if (result?.data) {
        this.ordersData = result.data.orderList;
        this.totalOrdersRecords = result.data.totalRecords;
        this.orderPaging = result.data.pagingModel;
        this.ordersData.map(x => {
          x.isOnlyGiftCardOrder = !x.orderInfo.orderItemType.includes(OrderType.combo) && !x.orderInfo.orderItemType.includes(OrderType.dish) && !x.orderInfo.orderItemType.includes(OrderType.mealPrep);
        });
      }
      this.pagingDisabled = false;
    });
  }
  generateCSV(): void {
    this.orderService.generateOrderCsvReport(this.filter).pipe(takeUntil(this.ngUnsubscribe$)).subscribe((result) => {
      this.media.downloadFile(result.data, 'Order_Report.csv');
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
    this.getOrders();
  }
  showSubItem(ind): void {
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
    this.trFlag = -1;
  }

  toggleTrFun(ind, orderId?: string): void {
    if (orderId) {
      this.isLoaded = false;
      this.orderService.getOrderDetailByOrderId(orderId)
        .pipe(finalize(() => (this.isLoaded = true)), takeUntil(this.ngUnsubscribe$))
        .subscribe(res => {
          this.orderList = res.data;
        })
    }
    this.trFlag = ind;
  }

  viewOrderDetail(customerId, orderId): void {
    this.orderViewSidebarService.toggleEditBar({
      orderId: orderId,
      customerId: customerId,
      flag: true,
    });
  }
  customerProfile(customerId): void {
    this.router.navigate(['/Customerprofile', customerId]);
  }
  genieProfile(genieId): void {
    this.router.navigate(['/genie/profile/', genieId]);
  }
  cancel(orderId, userId): void {
    this.confirmationDialogService.confirm('Cancel', 'Are you sure to cancel the selected order?', 'Yes', 'No', popupsize, true).then((confirmed) => {
      if (confirmed) {
        this.ConfirmedYes(confirmed, orderId, userId);
      }
    }).catch(() => { });
  }
  ConfirmedYes(userInput, orderId, userId): void {
    if (userInput) {
      this.orderService
        .cancelOrder(orderId, userId)
        .pipe(takeUntil(this.ngUnsubscribe$))
        .subscribe((result) => {
          this.getOrders();
          if(!result.data){
            this.alertService.error('You can not cancel this order as your payment source card is expired. Please contact to CookinGenie support.');
          }
          else{
            this.alertService.success('Order Cancelled Successfully.');
          }

        });
    }
  }
  updateOrder(item: IOrders): void {
    this.hasOrderModalVisible = true;
    this.orderData = item;
    document.body.classList.add('overflow-hidden');
  }
  editOrder(item: IOrders): void {
    this.hasRescheduleModalVisible = true;
    this.rescheduleOrderData = item;
    document.body.classList.add('overflow-hidden');
  }

  changeGenie(item: IOrders): void {
    this.hasChangeModalVisible = true;
    this.changeGenieOrderData = item;
    document.body.classList.add('overflow-hidden');
  }

  editAddressInstruction(index): void {
    this.addressInstructionFlag = index;
  }

  onShownPopoverInstruction(instruction: any): void {
    this.hasSaveInstruction = false;
    this.tempOrignalInstruction = _.cloneDeep(instruction);
    this.tempInstruction = _.cloneDeep(instruction);
  }
  onHideInstructionPopover(item: any): void {
    if (!this.hasSaveInstruction) {
      item.instruction = this.tempOrignalInstruction;
      this.hasSaveInstruction = false;
    }
  }

  saveInstruction(item: any): void {
    this.hasSaveInstruction = true;
    item.instruction = this.tempInstruction;
    this.updateInstructionModel.Id = item.id;
    this.updateInstructionModel.Instruction = this.tempInstruction;
    this.orderService
      .updateOrderItemInstruction(this.updateInstructionModel)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((result) => {
        this.alertService.success('Instruction successfully updated');
      });
    this.hideAllPopover();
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
  updateAddressInstruction(order): void {
    if (this.tempAddressInstruction) {
      this.hasSaveInstruction = true;
      order.addressInstruction = this.tempAddressInstruction;
      this.updateInstructionModel.Id = order.orderId;
      this.updateInstructionModel.Instruction = this.tempAddressInstruction;
      this.orderService
        .updateAddressInstruction(this.updateInstructionModel)
        .pipe(takeUntil(this.ngUnsubscribe$))
        .subscribe((result) => {
          this.alertService.success('Address instruction successfully updated');
          this.addressInstructionFlag = -1;
        });
      this.hideAllPopover();
    } else {
      this.alertService.error('Please provide instruction');
    }
  }

  closeAsideComponent(event): void {
    if (event.isClose) {
      this.hasRescheduleModalVisible = false;
      this.hasOrderModalVisible = false;
      this.hasChangeModalVisible = false;
      document.body.classList.remove('overflow-hidden');
    }
    if (event.apiCalled) {
      this.getOrders();
    }
  }

  proceedToPay(item): void {
    if (item) {
      this.orderDetail = item;
      this.orderModel.amount = item.orderInfo.actualAmount;
      this.orderModel.genieId = item.orderGenieInfo.genieId;
      this.orderModel.genieName = item.orderGenieInfo.genieName;
      this.orderModel.customerAddress = item.orderCustomerInfo.customerAddress;
      this.orderModel.orderId = item.orderInfo.orderId;
      this.orderModel.orderNo = item.orderInfo.orderNo;
    }
    this.hasProceedToPay = true;
    document.body.classList.add('overflow-hidden');
  }

  closeProceedToPayComponent(event): void {
    if (event.apiCalled) {
      this.getOrders();
    }
    this.hasProceedToPay = event.isClose;
    document.body.classList.remove('overflow-hidden');
  }

  viewAllCombo(index: number, jIndex: number): void {
    this.visibleComboDishIndex = this.visibleComboDishIndex == 'elem_' + index + jIndex ? '' : 'elem_' + index + jIndex;
  }

  openAddTipModal(item: IOrders): void {
    this.customerId = item.orderCustomerInfo.customerId;
    this.orderTipAmout = 0;
    this.hasTipComponentVisible = true;
    this.tipDetail = item.tipForGenie;
    this.orderTipAmout = item.orderInfo.alaCarteTotal + item.orderInfo.comboTotal + item.orderInfo.mealPrepTotal + item.orderInfo.serviceStylePrice;
    this.orderTipDetail = item;
    document.body.classList.add('overflow-hidden');
  }

  closeTipModalComponent(event: any): void {
    this.hasTipComponentVisible = false;
    document.body.classList.remove('overflow-hidden');
  }

  openViewChatModal(item: IOrders): void {
    this.chatOrder = item;
    this.chatSessionId = item.orderInfo.chatSessionId;
    document.body.classList.add('overflow-hidden');
    this.hasViewChatSidebarVisible = !this.hasViewChatSidebarVisible;
  }

  closeViewChatModal(event: any): void {
    this.hasViewChatSidebarVisible = false;
    document.body.classList.remove('overflow-hidden');
  }

  hideAllPopover(): void {
    this.popovers.forEach((popover: PopoverDirective) => {
      popover.hide();
    });
  }

  ngOnDestroy(): void {
    this.ngUnsubscribe$.next();
    this.ngUnsubscribe$.complete();
    document.body.classList.remove('overflow-hidden');
  }
}
