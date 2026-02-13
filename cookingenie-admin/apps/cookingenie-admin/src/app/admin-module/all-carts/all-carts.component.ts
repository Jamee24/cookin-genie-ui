import { Component, OnInit } from '@angular/core';
import { CartService, DefaultPageSize } from '@cookingenie/utility';
import { DatePipe } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-all-carts',
  templateUrl: './all-carts.component.html',
  styleUrls: ['./all-carts.component.scss'],
})
export class AllCartsComponent implements OnInit {
  PageNumber = 1;
  dataList: any;
  paging = { totalRecords: 0 };
  previousPage = 1;
  filter: any = {
    day: 0,
    date: [],
    //OrderId: 0,
    //CustomerName: '',
    FromDate: '',
    Todate: '',
    //Status: '',
    PerPage: DefaultPageSize,
    Page: 1,
    SortBy: '',
    Reverse: false,
  };
  visibleIndex = -1;
  trFlag = -1;
  public visibleComboDishIndex: string = '';
  public pagingDisabled:boolean = false;

  constructor(
    private cartService: CartService,
    private datePipe: DatePipe,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.getCarts();
  }

  onSearch(value): void {
    //this.filter.OrderId = 0;
    //this.filter.CustomerName = '';
    this.filter.FromDate = '';
    this.filter.Todate = '';
    //this.filter.Status = '';
    this.filter.day = null;
    this.filter.date = [];
    //if (parseFloat(value)) {
    //  this.filter.OrderId = value;
    //}
    //else {
    //  this.filter.CustomerName = value;
    //}
    this.getCarts();
  }

  onFilter(value): void {
    //this.filter.OrderId = 0;
    //this.filter.CustomerName = '';
    this.filter.FromDate = '';
    this.filter.Todate = '';
    //this.filter.Status = '';
    this.filter.day = 0;
    this.filter.date = [];
    if (value.FromDate != '') {
      this.filter.FromDate = this.datePipe.transform(
        value.FromDate,
        'MM/dd/yyyy HH:mm'
      );
    }
    if (value.Todate != '') {
      this.filter.Todate = this.datePipe.transform(
        value.Todate,
        'MM/dd/yyyy HH:mm'
      );
    }
    //if (value.Status != '') {
    //  this.filter.Status = value.Status;
    //}

    this.getCarts();
  }

  getCarts(): void {
    this.cartService.GetCartList(this.filter).subscribe((result) => {
      this.dataList = result?.data;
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
    _this.getCarts();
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
      this.getCarts();
    }
  }

  toggleTrFun(ind): void {
    this.trFlag = ind;
  }

  getDataFilter(_value): void {
    this.filter.day = _value.day;
    if (_value.date != null) {
      this.filter.date[0] = this.datePipe.transform(
        _value.date[0],
        'MM/dd/yyyy HH:mm'
      );
      this.filter.date[1] = this.datePipe.transform(
        _value.date[1],
        'MM/dd/yyyy HH:mm'
      );
    } else {
      this.filter.date = [];
    }
    this.getCarts();
  }

  genieProfile(genieId): void {
    this.router.navigate(['/genie/profile/', genieId]);
  }

  customerProfile(customerId): void {
    this.router.navigate(['/Customerprofile', customerId]);
  }

  viewAllCombo(index: number, jIndex: number): void {
    this.visibleComboDishIndex =
      this.visibleComboDishIndex == 'elem_' + index + jIndex
        ? ''
        : 'elem_' + index + jIndex;
  }
}
