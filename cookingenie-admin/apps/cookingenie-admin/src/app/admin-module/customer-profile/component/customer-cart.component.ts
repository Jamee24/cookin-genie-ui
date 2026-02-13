import { Component, OnInit, Input } from '@angular/core';
import { CartService, DefaultPageSize } from '@cookingenie/utility';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-customer-cart',
  templateUrl: './customer-cart.component.html',
  styleUrls: ['./customer-cart.component.scss'],
})
export class CustomerCartComponent {
  PageNumber: number = 1;
  @Input('InputCustomerId') customerId;
  dataList: any;
  cartList: any;
  paging = { totalRecords: 0 };
  previousPage: number = 1;
  filter: any = {
    day: 30,
    date: [],
    OrderId: null,
    CustomerName: '',
    CustomerId: null,
    FromDate: '',
    Todate: '',
    Status: '',
    PerPage: DefaultPageSize,
    Page: 1,
    SortBy: '',
    Reverse: false,
  };
  cartPagingModel: any = {
    currentPage: 1,
    pageSize: DefaultPageSize,
    totalRecords: 0,
  };
  visibleIndex = -1;
  trFlag = -1;
  public pagingDisabled:boolean = false;

  constructor(private cartService: CartService, private datePipe: DatePipe) {}

  ngOnChanges() {
    this.getCarts();
  }

  getCarts() {
    this.filter.CustomerId = this.customerId;
    this.cartService.GetCartList(this.filter).subscribe((result) => {
      this.dataList = result?.data;
      this.cartList = result?.data?.collection.filter(
        (x) => x.status == 'Active'
      );
      this.cartPagingModel.currentPage = this.dataList.pagingModel.currentPage;
      this.cartPagingModel.pageSize = this.dataList.pagingModel.pageSize;
      this.cartPagingModel.totalRecords = this.cartList?.length;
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
    _this.getCarts();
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
    if (page != this.filter.Page) {
      this.previousPage = page;
      this.filter.Page = page;
      this.getCarts();
    }
  }

  toggleTrFun(ind) {
    this.trFlag = ind;
  }
}
