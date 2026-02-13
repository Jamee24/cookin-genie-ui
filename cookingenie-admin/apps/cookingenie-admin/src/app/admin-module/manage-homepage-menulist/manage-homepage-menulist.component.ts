import { Component, OnInit } from '@angular/core';
import { MenuItemsService } from '@cookingenie/utility';
import { ToastrService } from 'ngx-toastr';
import { FormGroup, FormBuilder } from '@angular/forms';
import { Subject } from 'rxjs';
import { debounceTime, distinctUntilChanged, takeUntil } from 'rxjs/operators';

@Component({
  selector: 'app-manage-homepage-menulist',
  templateUrl: './manage-homepage-menulist.component.html',
  styleUrls: ['./manage-homepage-menulist.component.scss'],
})
export class ManageHomePageMenulistComponent implements OnInit {
  public searchQueryChanged: Subject<string> = new Subject<string>();
  public ngUnsubscribe$ = new Subject();
  PageNumber: number = 1;
  dataList: any;
  previousPage: number = 1;
  cusines = [];
  dynamicMenuForm: FormGroup;
  filter: any = {
    SearchText: '',
    PerPage: 21,
    Page: 1,
    SortBy: '',
    Reverse: false,
  };
  public pagingDisabled: boolean = false;

  constructor(
    private formBuilder: FormBuilder,
    private _alertService: ToastrService,
    private menuItemsService: MenuItemsService
  ) {
    this.searchQueryChanged
      .pipe(
        debounceTime(1000),
        distinctUntilChanged(),
        takeUntil(this.ngUnsubscribe$)
      )
      .subscribe((res) => {
        this.filter.page = 1;
        this.getMenuItems();
      });
  }

  ngOnInit() {
    this.setMenuItemFormValidation();
    this.getMenuItems();
  }

  searchByName(text): void {
    this.searchQueryChanged.next(text);
  }

  setMenuItemFormValidation() {
    this.dynamicMenuForm = this.formBuilder.group({
      cusineid: [0],
      menuitemname: [''],
    });
  }

  getMenuItems() {
    this.menuItemsService
      .getLandingPageDishes(this.filter)
      .subscribe((result) => {
        this.dataList = result?.data;
        this.pagingDisabled = false;
      });
  }

  loadPage(page: number) {
    this.pagingDisabled = true;
    if (page != this.filter.Page) {
      this.previousPage = page;
      this.filter.Page = page;
      this.getMenuItems();
    }
  }
  add(id) {
    if (this.dataList.totalSelectedCount == 6) {
      this._alertService.error(
        'You can not add more than 6 dishes on landing page.'
      );
      return true;
    } else {
      this.menuItemsService.UpdateIsHomeDish(id).subscribe((result) => {
        if (result) {
          this.getMenuItems();
          this._alertService.success(
            'Dish image successfully added on home page.'
          );
        }
      });
    }
  }
  remove(id) {
    this.menuItemsService.UpdateIsHomeDish(id).subscribe((result) => {
      if (result?.data) {
        this.getMenuItems();
        this._alertService.success(
          'Dish image successfully removed from home page.'
        );
      }
    });
  }
  menuItemSearch() {
    this.filter.Page = 1;
    this.getMenuItems();
  }

  reset() {
    this.filter.Page = 1;
    this.getMenuItems();
  }
}
