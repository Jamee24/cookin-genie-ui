import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import * as data from '../../../../../../apps/cookingenie-admin/src/assets/json/genie-listing.json';
import * as dataHeader from '../../../../../../apps/cookingenie-admin/src/assets/json/genie-listing-table-header.json';
import { GenieService, DefaultPageSize, SlideInOutAnimation } from '@cookingenie/utility';
import { Subject } from 'rxjs';
import {
  debounceTime,
  distinctUntilChanged,
  take,
  takeUntil,
} from 'rxjs/operators';
import { Guid } from 'guid-typescript';
import { ActivatedRoute, Router } from '@angular/router';
import { FilterSearchComponent } from '@cookingenie/filter-search';

@Component({
  selector: 'app-genies',
  templateUrl: './genies.component.html',
  styleUrl: './genies.component.scss',
  animations: [SlideInOutAnimation],
})
export class GeniesComponent implements OnInit, OnDestroy {

  @ViewChild('filterSearchComponent') filterSearchComponent!: FilterSearchComponent;
  public genieModelId = 0;
  previousPage = 1;
  public emptyGuid = Guid.EMPTY;
  public genieModelData: any = null;
  public hasGenieProfileVisible = false;
  public activeTab = 'reviewed';
  private tempData: any = (data as any).default;
  private tableHeaderData: any = (dataHeader as any).default;
  public searchQueryChanged: Subject<string> = new Subject<string>();
  public ngUnsubscribe$ = new Subject();
  public headerColumns = [];
  public data: any = null;
  public reviewedData: any = null;
  // public interviewCount = 0;
  // public screeningCount = 0;
  public activeCount = 0;
  public inactiveCount = 0;
  //public disqualifiedCount = 0;
  public reviewedTabCount = 0;
  public isFiltersApplied = false;
  public manageTabs = 2;
  public filterModel = {
    Page: 1,
    Name: '',
    PerPage: 10,
    ManageTabValue: 2,
  };
  public pagingModel = {
    currentPage: 1,
    pageSize: DefaultPageSize,
    totalRecords: 0,
  };
  public showlistloader = true;
  public genieCollection: any = [];

  constructor(
    private genieService: GenieService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.genieService.updatemanageGenieListData
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((x) => {
        if (x != null && x.reload) {
          this.manageTabs = x.tab;
          this.filterModel.Page = x.currentPage;
          this.filterModel.ManageTabValue = this.manageTabs;
          this.filterModel.Name = x.search;
          if (this.filterSearchComponent) {
            this.filterSearchComponent.clearSearchValue();
          }
          this.genieData();
        }
      });
  }

  ngOnInit(): void {
    this.route.params.pipe(take(1)).subscribe((params) => {
      if (params['tab']) {
        this.setActiveTab(params['tab']);
        this.genieData();
      }
    });
  }

  toggleTab(type: any): void {
    this.showlistloader = true;
    this.activeTab = type;
    switch (this.activeTab) {
      case 'reviewed':
        this.headerColumns = this.tableHeaderData.reviewed;
        this.manageTabs = 2;
        this.router.navigate(['/genie/list', 2], { relativeTo: this.route });
        break;
      case 'active':
        this.headerColumns = this.tableHeaderData.active;
        this.manageTabs = 4;
        this.router.navigate(['/genie/list', 4], { relativeTo: this.route });
        break;
      case 'inactive':
        this.headerColumns = this.tableHeaderData.inactive;
        this.manageTabs = 3;
        this.router.navigate(['/genie/list', 3], { relativeTo: this.route });
        break;
      default:
        this.headerColumns = this.tableHeaderData.interview;
        this.manageTabs = 2;
        this.router.navigate(['/genie/list', 2], { relativeTo: this.route });
        break;
    }
    this.filterModel.Page = 1;
    this.filterModel.PerPage = 10;
    this.filterModel.Name = '';
    this.filterModel.ManageTabValue = this.manageTabs;
    if (this.filterSearchComponent) {
      this.filterSearchComponent.clearSearchValue();
    }
    this.genieData();
  }

  setActiveTab(type: any): void {
    switch (type) {
      case '2':
        this.activeTab = 'reviewed';
        this.headerColumns = this.tableHeaderData.reviewed;
        this.manageTabs = 2;
        break;
      case '4':
        this.activeTab = 'active';
        this.headerColumns = this.tableHeaderData.active;
        this.manageTabs = 4;
        break;
      case '3':
        this.activeTab = 'inactive';
        this.headerColumns = this.tableHeaderData.inactive;
        this.manageTabs = 3;
        break;
      default:
        this.headerColumns = this.tableHeaderData.reviewed;
        this.manageTabs = 2;
        this.activeTab = 'reviewed';
    }
    /*    this.getManageGenieTabsList();*/
    this.filterModel.ManageTabValue = this.manageTabs;
    //this.genieData();
  }
  addEditGenie(id: any, item: any): void {
    this.hasGenieProfileVisible = !this.hasGenieProfileVisible;
    this.genieModelId = id;
    this.genieModelData = item;
    document.body.classList.add('overflow-hidden');
  }

  closeAsideComponent(event: any): void {
    this.hasGenieProfileVisible = event.isClose;

    const eventmodel = {
      tab: this.manageTabs,
      reload: true,
      currentPage: this.filterModel.Page,
      search: this.filterModel.Name,
    };
    this.genieService.updatemanageGenieListSubject.next(eventmodel);
    document.body.classList.remove('overflow-hidden');
  }

  onPagingChange(event: any): void {
    if (event != this.filterModel.Page) {
      this.previousPage = event;
      this.filterModel.Page = event;
      this.genieData();
    }
  }

  onPagingSizeChange(event: any): void {
    if (event) {
      this.filterModel.Page = 1;
      this.filterModel.PerPage = event;
      this.filterModel.ManageTabValue = this.manageTabs;
      this.genieData();
    }
  }

  genieData(): void {
    const eventmodel = {
      tab: this.manageTabs,
      reload: false,
      currentPage: this.filterModel.Page,
      search: this.filterModel.Name,
    };
    this.genieService.updatemanageGenieListSubject.next(eventmodel);
    this.genieService.getManageGenieTabsList(this.filterModel)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((result) => {
        if (result) {
          setTimeout(() => {
            this.reviewedData = result.data;
            this.pagingModel = result.data.pagingModel;
            this.activeCount = result.data.activeCount;
            this.inactiveCount = result.data.inactiveCount;
            this.reviewedTabCount = result.data.reviewedTabCount;
            this.showlistloader = false;
          }, 200);
        }
      });
  }

  getManageGenieTabsList(): void {
    this.data = [];
    this.showlistloader = true;
    this.filterModel.ManageTabValue = this.manageTabs;
    this.genieService
      .getManageGenieTabsList(this.filterModel)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((res) => {
        if (res) {
          this.data = res.data;
          this.showlistloader = false;
          this.pagingModel = res.data.pagingModel;
        }
      });
  }

  searchByCode(text: string): void {
    // this.showlistloader = true;
    // this.searchQueryChanged.next(text);
    setTimeout(() => {
      this.filterModel.Page = 1;
      this.filterModel.Name = text;
      this.filterModel.ManageTabValue = this.manageTabs;
      this.isFiltersApplied = true;
      this.genieData();
    }, 200);
  }
  ngOnDestroy(): void {
    this.ngUnsubscribe$.next(true);
    this.ngUnsubscribe$.complete();
  }
}
