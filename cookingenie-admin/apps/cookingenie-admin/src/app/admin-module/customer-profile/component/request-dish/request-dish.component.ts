import { DatePipe } from '@angular/common';
import { Component, Input, OnInit } from '@angular/core';
import { BsDatepickerConfig } from 'ngx-bootstrap/datepicker';
import { Subject } from 'rxjs';
import { debounceTime, distinctUntilChanged, takeUntil } from 'rxjs/operators';
import { DefaultPageSize } from '@cookingenie/utility';
import { RequestDishService } from '../../../requested-dishes/service/request-dish.service';

@Component({
  selector: 'app-request-dish',
  templateUrl: './request-dish.component.html',
  styleUrls: ['./request-dish.component.scss'],
})
export class RequestDishComponent implements OnInit {
  @Input('InputCustomerId') customerId;
  creationDate: any = null;
  public hasRequestDishModalVisible = false;
  PageNumber = 1;
  dataList: any;
  paging = { totalRecords: 0 };
  dishName: any = '';
  previousPage = 1;
  totalRecords = 0;
  filter: any = {
    SearchText: '',
    RequestFromDate: null,
    RequestToDate: null,
    zz: null,
    PerPage: DefaultPageSize,
    Page: 1,
    SortBy: '',
    Reverse: false,
  };
  public searchQueryChanged: Subject<string> = new Subject<string>();
  public ngUnsubscribe$ = new Subject();
  public searchCode: any;
  orderViewBar = false;
  public pagingDisabled:boolean = false;

  constructor(
    private datePipe: DatePipe,
    private requestDishService: RequestDishService
  ) {
    this.searchQueryChanged
      .pipe(
        debounceTime(1000),
        distinctUntilChanged(),
        takeUntil(this.ngUnsubscribe$)
      )
      .subscribe((res) => {
        this.filter.Name = res;
        this.getRequestDishList();
      });
  }
  bsConfig: Partial<BsDatepickerConfig>;

  ngOnInit(): void {
    this.getRequestDishList();
    this.bsConfig = Object.assign(
      {},
      {
        containerClass: 'theme-dark-blue',
        isAnimated: true,
        showWeekNumbers: false,
      }
    );
  }
  searchParam(): void {
    this.filter.Page = 1;

    if (this.creationDate) {
      this.filter.RequestFromDate = this.datePipe.transform(
        this.creationDate[0],
        'MM/dd/yyyy'
      );
      this.filter.RequestToDate = this.datePipe.transform(
        this.creationDate[1],
        'MM/dd/yyyy'
      );
    } else {
      this.filter.RequestFromDate = null;
      this.filter.RequestToDate = null;
    }

    this.getRequestDishList();
  }
  openRequestedDishModal(dish): void {
    this.hasRequestDishModalVisible = !this.hasRequestDishModalVisible;
    this.dishName = dish;
  }

  searchByCode(text): void {
    this.searchQueryChanged.next(text);
  }

  getRequestDishList(): void {
    this.filter.PersonId = this.customerId;
    this.requestDishService
      .getRequestDishList(this.filter)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((result) => {
        this.dataList = result?.data;
        this.totalRecords = result?.data?.totalRecords;
        this.pagingDisabled = false;
      });
  }

  loadPage(page: number): void {
    this.pagingDisabled = true;
    if (page != this.filter.Page) {
      this.previousPage = page;
      this.filter.Page = page;
      this.getRequestDishList();
    }
  }
}
