import { DatePipe } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { BsDatepickerConfig } from 'ngx-bootstrap/datepicker';
import { Subject } from 'rxjs';
import { debounceTime, distinctUntilChanged, takeUntil } from 'rxjs/operators';
import { DefaultPageSize, SlideInOutAnimation } from '@cookingenie/utility';
import { RequestDishService } from '../../service/request-dish.service';

@Component({
  selector: 'app-requested-dishes',
  templateUrl: './requested-dishes.component.html',
  styleUrls: ['./requested-dishes.component.scss'],
  animations: [SlideInOutAnimation],
})
export class RequestedDishesComponent implements OnInit {
  creationDate: any = null;
  public hasRequestDishModalVisible = false;
  PageNumber = 1;
  dataList: any;
  paging = { totalRecords: 0 };
  requestDish: any;
  previousPage = 1;
  totalRecords = 0;
  filter: any = {
    RequestFromDate: null,
    RequestToDate: null,
    SearchText: '',
    PerPage: DefaultPageSize,
    Page: 1,
    SortBy: '',
    Reverse: false,
  };
  public searchQueryChanged: Subject<string> = new Subject<string>();
  public ngUnsubscribe$ = new Subject();
  public searchCode: any;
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
        this.filter.SearchText = res;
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
  openRequestedDishModal(item): void {
    this.hasRequestDishModalVisible = !this.hasRequestDishModalVisible;
    this.requestDish = item;
  }
  searchByCode(text): void {
    this.searchQueryChanged.next(text);
  }
  getRequestDishList(): void {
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
      //this.filter.PageNumber = page;
      this.getRequestDishList();
    }
  }
  closeAsideComponent(event): void {
    if (event.apiCalled) {
      this.getRequestDishList();
    }
    this.hasRequestDishModalVisible = event.isClose;
  }

  clearDateFilter(): void {
    this.creationDate = null;
  }

  clearAllFilters() {
    this.filter.RequestFromDate = null;
    this.filter.RequestToDate = null;
    this.creationDate = null;
    this.getRequestDishList();
  }

  getInitials(fullName) {
    if (fullName == null) {
      return;
    }
    var initials = fullName.match(/\b\w/g) || [];
    return ((initials.shift() || '') + (initials.pop() || '')).toUpperCase();
  }
}
