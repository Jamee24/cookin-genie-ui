import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { DefaultPageSize } from '@cookingenie/utility';

@Component({
  selector: 'app-customer-profile',
  templateUrl: './customer-profile.component.html',
  styleUrls: ['./customer-profile.component.scss'],
})
export class CustomerProfileComponent implements OnInit, OnDestroy {
  menuItemId = 0;
  orderReviewId = null;
  flagBar: boolean = false;
  tabsFlag: any;
  customerId: any = 0;
  orderStatus = { completed: false, canceled: false, upcoming: false };
  orderCompletedTag = false;
  orderCancelledTag = false;
  orderUpcomingTag = false;
  genieProfile: any = null;
  genieOrders: any = [];
  PageNumber = 1;
  dataList: any;
  paging = { totalRecords: 0 };
  previousPage = 1;
  filter: any = {
    OrderStatus: { Completed: false, Canceled: false, UpComing: false },
    OrderId: 0,
    GenieId: 0,
    CustomerName: '',
    FromDate: '',
    Todate: '',
    Status: '',
    PageSize: DefaultPageSize,
    PageNumber: 1,
    SortBy: '',
    Reverse: false,
  };
  visibleIndex = -1;

  constructor(
    private readonly route: ActivatedRoute
  ) {
    this.route.params.subscribe((params) => {
      this.customerId = params['id'];
    });
  }

  ngOnInit(): void {
    this.tabsFlag = localStorage.getItem('profileActiveTabs') || 1;
  }

  pTabsChange(index): void {
    this.menuItemId = 0;
    this.orderReviewId = null;
    localStorage.setItem('profileActiveTabs', index);
    this.tabsFlag = index;
  }

  getMenuItemId($event): void {
    this.menuItemId = $event;
  }

  getOrderId($event): void {
    this.orderReviewId = $event;
  }

  ngOnDestroy(): void {
    localStorage.removeItem('profileActiveTabs');
  }
}
