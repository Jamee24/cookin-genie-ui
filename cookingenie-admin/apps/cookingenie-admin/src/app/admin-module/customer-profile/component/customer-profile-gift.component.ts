import { Component, Input } from '@angular/core';
import { OrderViewSidebarService, GiftCertificateService, DefaultPageSize } from '@cookingenie/utility';

@Component({
  selector: 'app-customer-profile-gift',
  templateUrl: './customer-profile-gift.component.html',
  styleUrls: ['./profile.scss'],
})
export class CustomerProfileGiftComponent {
  @Input('InputCustomerId') customerId;
  orderStatus = {};
  trFlag = -1;
  orderViewBar: boolean = false;
  genieOrders = [];
  paging = { totalRecords: 0 };
  previousPage = 1;
  filter: any = {
    CustomerId: null,
    PageSize: DefaultPageSize,
    PageNumber: 1,
    SortBy: '',
    Reverse: false,
  };
  visibleIndex = -1;
  dataList: any;
  public pagingDisabled:boolean = false;

  constructor(
    private orderViewSidebarService: OrderViewSidebarService,
    private giftService: GiftCertificateService
  ) {
    this.orderViewSidebarService.orderViewSubjectObs.subscribe(
      (f) => (this.orderViewBar = f.flag)
    );
  }

  ngOnChanges() {
    this.getOrders();
  }
  getOrders() {
    this.filter.CustomerId = this.customerId;
    this.giftService.getCustomerGiftCard(this.filter).subscribe((result) => {
      this.dataList = result?.data;
      this.genieOrders = result?.data?.collection;
      this.pagingDisabled = false
    });
  }
  sort(sortBy) {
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
  loadPage(page: number) {
    this.pagingDisabled = true;
    if (page != this.filter.PageNumber) {
      this.previousPage = page;
      this.filter.PageNumber = page;
      this.getOrders();
    }
  }
  toggleTrFun(ind) {
    this.trFlag = ind;
  }

  viewOrderDetail(customerId, orderId) {
    this.orderViewSidebarService.toggleEditBar({
      orderId: orderId,
      customerId: customerId,
      flag: true,
    });
  }
}
