import { Component, OnDestroy, OnInit } from '@angular/core';
import { Guid } from 'guid-typescript';
import { ToastrService } from 'ngx-toastr';
import { debounceTime } from 'rxjs/internal/operators/debounceTime';
import { distinctUntilChanged } from 'rxjs/internal/operators/distinctUntilChanged';
import { takeUntil } from 'rxjs/internal/operators/takeUntil';
import { Subject } from 'rxjs/internal/Subject';
import { ICategoryModel, IFilterModel } from '../../model/cuisine';
import { MenuService } from '../../services/menu.service';
// import * as cloneDeep from 'lodash-es/cloneDeep';

@Component({
  selector: 'app-category',
  templateUrl: './category.component.html',
  styleUrls: ['./category.component.scss'],
})
export class CategoryComponent implements OnInit, OnDestroy {
  public ngUnsubscribe$ = new Subject();
  public searchQueryChanged: Subject<string> = new Subject<string>();
  public model = {} as ICategoryModel;
  public filterModel = {} as IFilterModel;
  public categoryCollection = [];
  public totalRecords = 0;
  public isEdit = false;
  public hasNoDataFound = false;
  public pagingDisabled: boolean = false;

  constructor(
    private menuService: MenuService,
    private alertService: ToastrService
  ) {
    this.searchQueryChanged
      .pipe(
        debounceTime(1000),
        distinctUntilChanged(),
        takeUntil(this.ngUnsubscribe$)
      )
      .subscribe((res) => {
        this.filterModel.page = 1;
        this.getCategory();
      });
  }

  ngOnInit(): void {
    this.model.categoryId = Guid.createEmpty().toString();
    this.model.sequenceNo = 1;
    this.filterModel.page = 1;
    this.filterModel.perPage = 10;
    this.filterModel.name = '';
    this.getCategory();
  }

  searchByName(text): void {
    this.searchQueryChanged.next(text);
  }

  updateCategory(item: any): void {
    const cloneItem = { ...item };
    this.model = cloneItem;
    this.isEdit = true;
  }

  getCategory(): void {
    this.menuService
      .GetCategoryList(this.filterModel)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((res) => {
        if (res) {
          this.categoryCollection = res?.data;
          this.totalRecords =
            this.categoryCollection.length > 0
              ? this.categoryCollection[0].totalRecord
              : 0;
          this.hasNoDataFound =
            this.categoryCollection.length > 0 ? false : true;
        }
        this.pagingDisabled = false;
      });
  }

  onSubmit(): void {
    this.menuService
      .PostCategory(this.model)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((res) => {
        if (res?.data) {
          if (Guid.parse(this.model.categoryId).isEmpty()) {
            this.alertService.success('Category added successfully!');
          } else {
            this.alertService.success('Category updated successfully!');
          }
          this.resetForm();
          this.getCategory();
        }
      });
  }

  resetForm(): void {
    this.model = {} as ICategoryModel;
    this.model.categoryId = Guid.createEmpty().toString();
    this.model.sequenceNo = 1;
    this.isEdit = false;
  }

  loadPage(page: number): void {
    this.pagingDisabled = true;
    this.filterModel.page = page;
    this.getCategory();
  }

  handleSpace(event: any) {
    if (event.target.selectionStart === 0 && event.code === 'Space') {
      event.preventDefault();
    }
  }

  ngOnDestroy(): void {
    this.ngUnsubscribe$.next(true);
    this.ngUnsubscribe$.complete();
  }
}
