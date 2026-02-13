import {
  Component,
  OnInit,
  Input,
  OnDestroy,
  EventEmitter,
  Output,
} from '@angular/core';
import {
  MenuItemsService, CHECKBOX_STATES,
  DefaultPageSize,
  GenieStatusType, Media, SlideInOutAnimation,
  SlideUpDownAnimation,
  GenieMenuType
} from '@cookingenie/utility';
import { ToastrService } from 'ngx-toastr';
import { Guid } from 'guid-typescript';
import { Subject, debounceTime, distinctUntilChanged, takeUntil } from 'rxjs';
import Swal from 'sweetalert2';
import { Router } from '@angular/router';

@Component({
  selector: 'app-profile-menu',
  templateUrl: './profile-menu.component.html',
  styleUrls: ['./profile-menu.component.scss', '../profile.scss'],
  animations: [SlideInOutAnimation, SlideUpDownAnimation],
})
export class ProfileMenuComponent implements OnInit, OnDestroy {
  @Input() genieId: any;
  @Input() manageGenieTabId: any;
  public filter: any = {
    genieId: '',
    perPage: DefaultPageSize,
    page: 1,
    statusIds: [],
    menuTypeIds: [],
    searchTerm: ''
  };
  public menusCollection: any = [];
  public comboCollection: any = [];
  public relativeOrderFlag = -1;
  public menuItemToggleFlag = -1;
  public hasGenieMenuModalVisible = false;
  public hasMenuRawMaterialModalVisible = false;
  public menuModelId: any = null;
  public genieModelId = null;
  public price4 = 0;
  public price8 = 0;
  public previousPage = 1;
  public noDataFound = false;
  public hasActiveTabIndex = 1;
  public IsEditMaxDishVisibleId: any = null;
  editDishperCategoryFlag: boolean = true;
  public ngUnsubscribe$ = new Subject();
  status: boolean;
  @Input() comboNames: any;
  comboId: any;
  categoryName: any;
  dishresult: any;
  public dishPagingModel = {
    currentPage: 1,
    pageSize: DefaultPageSize,
    totalRecords: 0,
  };
  public comboPagingModel = {
    currentPage: 1,
    pageSize: DefaultPageSize,
    totalRecords: 0,
  };
  public dishModalViewOnlyMode = true;
  public dishCount: number;
  public genieStatusAllOptionInItState = CHECKBOX_STATES.Checked;
  public genieMenuTypeAllOptionInItState = CHECKBOX_STATES.Checked;
  public genieStatusType = GenieStatusType;
  public genieMenuType = GenieMenuType;
  public filterGenieStatusList = [
    {
      label: 'Online',
      value: this.genieStatusType.online,
      checked: true,
      disable: false,
    },
    {
      label: 'Offline',
      value: this.genieStatusType.offline,
      checked: true,
      disable: false,
    },
    {
      label: 'In Review',
      value: this.genieStatusType.in_review,
      checked: true,
      disable: false,
    },
  ];
  categoriesCollection: any;
  public filterGenieCategoryList = [];
  public filterGenieMenuTypeList = [
    {
      "label": "A La carte",
      "value": this.genieMenuType.Alacarte,
      "checked": true,
      "disabled": true
    },
    {
      "label": "Chef Special",
      "value": this.genieMenuType.ChefSpecial,
      "checked": true,
      "disabled": true
    },
    {
      "label": "Meal Prep",
      "value": this.genieMenuType.MealPrep,
      "checked": true,
      "disabled": true
    }
  ];
  private searchSubject = new Subject<string>();
  query: string = '';
  public showSearch: boolean = false;
  public isMenuTypeFilterApplied: boolean = false;
  public isStatusFilterApplied: boolean = false;
  public isMenuTypeFilterClicked: boolean = false;
  public isStatusFilterClicked: boolean = false;
  public showStatusFilter = false;
  public showMenuTypeFilter = false;
  public filterCount = 0;
  public noMenus = false;
  public pagingDisabled: boolean = false;
  public comboPagingDisabled: boolean = false;

  constructor(
    private alertService: ToastrService,
    private menuItemsService: MenuItemsService,
    private router: Router,
    private fileService: Media
  ) { }

  ngOnInit(): void {
    this.filter.genieId = this.genieId ? this.genieId : Guid.EMPTY;
    if (this.filter.genieId != Guid.EMPTY) {
      this.getMenuItems();
    }
    this.searchSubject.pipe(
      debounceTime(500),
      distinctUntilChanged()
    ).subscribe(query => {
      this.filter.searchTerm = query;
      this.getMenuItems();
    });
  }

  fetchCategory() {
    this.filterGenieCategoryList = [];
    this.menuItemsService
      .fetchCategory(this.filter.genieId)
      .subscribe((result) => {
        this.categoriesCollection = result?.data;
        this.categoriesCollection.forEach((item) => {
          const newItem = {
            label: item.categoryName,
            value: item.categoryName.toLowerCase(),
            checked: true,
            disabled: true,
            categoryId: item.categoryId,
          };
          this.filterGenieCategoryList.push(newItem);
        });
        this.filterGenieStatusList.map((item) =>
          this.filter.statusIds.push(item.value)
        );
        this.getFilterCount();
      });
  }

  onFilterGenieStatusChange(event: (string | number)[]): void {
    this.filter.statusIds = event;
  }

  onFilterGenieMenuTypeChange(event: (string | number)[]): void {
    const menuTypeIds = [];
    event.forEach((item) => {
      const matchingItem = this.filterGenieMenuTypeList.find(
        (obj) => obj.value === item
      );
      if (matchingItem) {
        menuTypeIds.push(matchingItem.value);
      }
    });
    this.filter.menuTypeIds = menuTypeIds;
  }

  onMenuTypeDropdownClose(): void {
    if (!this.isMenuTypeFilterClicked) {
      this.filter.menuTypeIds = [];
      this.filterGenieMenuTypeList.forEach((a) => {
        if (a.checked) {
          this.filter.menuTypeIds.push(a.value);
        }
      });
    }
    this.showMenuTypeFilter = false;
    this.isMenuTypeFilterClicked = false;
  }

  onStatusDropdownClose(): void {
    if (!this.isStatusFilterClicked) {
      this.filter.statusIds = [];
      this.filterGenieStatusList.forEach((a) => {
        if (a.checked) {
          this.filter.statusIds.push(a.value);
        }
      });
    }
    this.showStatusFilter = false;
    this.isStatusFilterClicked = false;
  }

  getFilterCount(): void {
    let count = 0;
    if (this.filter.menuTypeIds.length > 0) {
      count += 1;
    }
    if (this.filter.statusIds.length > 0) {
      count += 1;
    }
    this.filterCount = count;
  }

  markListChecked() {
    const filterGenieStatusList = this.filterGenieStatusList.map((a) => {
      const exists = this.filter.statusIds.find((b) => a.value == b);
      return exists ? ((a.checked = true), a) : ((a.checked = false), a);
    });
    this.filterGenieStatusList = [...filterGenieStatusList];
    const filterGenieMenuTypeList = this.filterGenieMenuTypeList.map((a) => {
      const exists = this.filter.menuTypeIds.find((b) => a.value == b);
      return exists ? ((a.checked = true), a) : ((a.checked = false), a);
    });
    this.filterGenieMenuTypeList = [...filterGenieMenuTypeList];
  }

  filterSearch(): void {
    // this.isFilterApplied = true;
    // this.isFilterSearchClicked = true;
    // this.showFilters = false;
    // this.filter.page = 1;
    // this.markListChecked();
    // this.getMenuItems();
    // this.isFilterSearchClicked = false;
  }

  applyMenuTypeFilter(): void {
    this.isMenuTypeFilterApplied = true;
    this.isMenuTypeFilterClicked = true;
    this.showMenuTypeFilter = false;
    this.showStatusFilter = false;
    this.filter.page = 1;
    this.markListChecked();
    this.getMenuItems();
    this.isMenuTypeFilterClicked = false;
  }

  applyStatusFilter() {
    this.isStatusFilterApplied = true;
    this.isStatusFilterClicked = true;
    this.showStatusFilter = false;
    this.showMenuTypeFilter = false;
    this.filter.page = 1;
    this.markListChecked();
    this.getMenuItems();
    this.isStatusFilterClicked = false;
  }


  getMenuItems(isDishSaved?: boolean): void {
    // this.getFilterCount();
    this.menuItemsService
      .GetDishList(this.filter)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((res) => {
        if (res?.data) {
          this.menusCollection = res?.data;
          if (!this.menusCollection) {
            this.noMenus = true;
            this.noDataFound = true;
          }
          this.status = res?.data?.collection?.isComboDish;
          this.dishPagingModel = res?.data?.pagingModel;
        }
        this.pagingDisabled = false
      });
  }

  getComboList(): void {
    this.menuItemsService
      .GetComboList(this.filter)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((res) => {
        this.comboCollection = res?.data;
        if (!this.comboCollection) {
          this.noDataFound = true;
        }
        this.comboPagingModel = res?.data?.pagingModel;
        this.comboPagingDisabled = false;
      });
  }

  changeStatusToOnline(comboId: any) {
    this.menuItemsService.comboStatusChange(comboId, 1).subscribe((result) => {
      if (result?.data) {
        this.comboCollection.comboCollection.forEach((x: any) => {
          if (x.comboId == comboId) {
            x.statusId = 1;
          }
        });
        this.alertService.success('Chef Special online successfully');
      }
      // else {
      //   this.alertService.error('Something went wrong');
      // }
    });
  }

  changeStatusToOffline(comboId: any) {
    this.menuItemsService.comboStatusChange(comboId, 5)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe({
        next: (result) => {
          if (result?.data) {
            this.comboCollection.comboCollection.forEach((x: any) => {
              if (x.comboId == comboId) {
                x.statusId = 5;
              }
            });
            this.alertService.success('Chef Special offline successfully');
          }
        }
      });
  }

  toggleMenuDetail(index): void {
    this.menuItemToggleFlag = index;
  }

  editDishperCategory(flag, id): void {
    this.IsEditMaxDishVisibleId = id;
    this.editDishperCategoryFlag = flag;
    if (this.editDishperCategoryFlag) {
      this.IsEditMaxDishVisibleId = null;
      this.getCategoryList();
    }
  }

  updateDishPerCategory(item): void {
    const model = {
      categoryRestrictionId: item.categoryRestrictionId,
      maxDishAllowed: Number(item.maxDishAllowed),
    };
    if (item.maxDishAllowed == null || item.maxDishAllowed == '') {
      return;
    } else {
      this.menuItemsService
        .updateDishPerCategory(model)
        .pipe(takeUntil(this.ngUnsubscribe$))
        .subscribe((res) => {
          this.dishresult = res?.data;
          if (this.dishresult == true) {
            this.alertService.success('Value Updated Successfully');
            this.getMenuItems(false);
            this.getCategoryList();
          }
        });
      this.editDishperCategoryFlag = true;
      this.IsEditMaxDishVisibleId = null;
    }
  }

  changemenuItemStatus(menuItemId: any, menuStatus: any): void {
    this.menuItemsService.changeDishStatus(menuItemId, menuStatus)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe({
        next: (result) => {
          if (result) {
            if (result.data?.success) {
              this.alertService.success(result.data?.message);
              this.getMenuItems(false);
              this.getCategoryList();
            } else {
              /* if (menuStatus == 1)*/ {
                this.alertService.error(result.data?.message);
                this.getMenuItems(false);
                this.getCategoryList();
              }
            }
          }
        }
      });
  }
  openAddEditGenieDishModal(id: string): void {
    this.hasGenieMenuModalVisible = !this.hasGenieMenuModalVisible;
    this.menuModelId = id == null ? Guid.EMPTY : id;
    this.genieModelId = this.genieId;
    this.dishModalViewOnlyMode = id == null ? false : true;
    document.body.classList.add('overflow-hidden');
  }

  openMenuRawMaterialModal(id: string, price4, price8): void {
    this.hasMenuRawMaterialModalVisible = !this.hasMenuRawMaterialModalVisible;
    this.menuModelId = id;
    this.price4 = price4;
    this.price8 = price8;
    document.body.classList.add('overflow-hidden');
  }

  closeAsideComponent(event: any): void {
    if (event.apiCalled) {
      if (!event.hasEdit) {
        this.filterGenieStatusList.forEach(x => x.checked = true);
        this.filterGenieMenuTypeList.forEach(x => x.checked = true);
        this.filter.statusIds = [];
        this.filter.menuTypeIds = [];
      }
      this.fetchCategory();
      this.getMenuItems(true);
      this.getCategoryList();
    }
    this.hasGenieMenuModalVisible = event.isClose;
    this.hasMenuRawMaterialModalVisible = event.isClose;
    document.body.classList.remove('overflow-hidden');
  }

  getCategoryList(): void {
    this.menuItemsService
      .getCategories(this.filter.genieId)
      .subscribe((result) => {
        this.categoryName = result?.data?.categoryRestrictionList;
      });
  }

  loadPage(page: number) {
    this.pagingDisabled = true;
    if (page != this.filter.page) {
      this.previousPage = page;
      this.filter.page = page;
      this.getMenuItems(false);
    }
  }

  loadPageCombo(page: number) {
    this.comboPagingDisabled = true;
    if (page != this.filter.page) {
      this.previousPage = page;
      this.filter.page = page;
      this.getComboList();
    }
  }

  navTabChange(index: number): void {
    this.hasActiveTabIndex = index;
    sessionStorage.setItem('genieProfilActiveTabIndex', index.toString());
    if (index == 2)
      this.getComboList();
    if (index == 3)
      this.getCategoryList();
  }


  onChangeDishPageSize(event: any): void {
    this.filter.perPage = this.dishPagingModel.pageSize;
    setTimeout(() => {
      this.getMenuItems(false);
    }, 500);
  }

  onChangeComboPageSize(event: any): void {
    this.filter.perPage = this.comboPagingModel.pageSize;
    setTimeout(() => {
      this.getComboList();
    }, 500);
  }

  delete(item: any) {
    Swal.fire({
      allowOutsideClick: false,
      allowEscapeKey: false,
      title: 'Are you sure?',
      text: 'you want to delete this combo',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes, Delete It',
      cancelButtonText: 'Cancel',
      confirmButtonColor: '#444F34',
      cancelButtonColor: '#AB4D21',
      reverseButtons: true,
    }).then((result) => {
      if (result.isConfirmed) {
        this.menuItemsService.deleteCombo(item.comboId).subscribe((result) => {
          if (result?.data) {
            this.comboCollection.comboCollection =
              this.comboCollection?.comboCollection.filter(
                (x) => x.comboId != item.comboId
              );
            this.alertService.success('Chef special deleted successfully');
            this.getComboList();
          }
          else {
            this.alertService.error('You cannot delete the chef special as it is included in upcoming order.');
          }
        });
      }
    });
  }

  deleteDishItem(item: any) {
    Swal.fire({
      allowOutsideClick: false,
      allowEscapeKey: false,
      title: 'Are you sure?',
      text: 'you want to delete this dish',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes, Delete It',
      cancelButtonText: 'Cancel',
      confirmButtonColor: '#444F34',
      cancelButtonColor: '#AB4D21',
      reverseButtons: true,
    }).then((result) => {
      if (result.isConfirmed) {
        this.menuItemsService.deleteDish(item.id).subscribe((result) => {
          if (result?.data) {
            this.menusCollection.collection =
              this.menusCollection?.collection.filter((x) => x.id != item.id);
            this.alertService.success('Dish item deleted successfully');
            this.getMenuItems(false);
          }
          else {
            this.alertService.error('You cannot delete the dish as it is included in upcoming order.');
          }
        });
      }
    });
  }

  parseIngredients(items: any) {
    return JSON.parse(items);
  }

  convertMinutesToTimeFormat(minutes) {
    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;

    if (hours === 0) {
      return `${remainingMinutes}m`;
    } else {
      return `${hours}h ${remainingMinutes}m`;
    }
  }

  onSearchClose() {
    if (this.filter.searchTerm) {
      this.filter.searchTerm = '';
      this.getMenuItems();
    }
    this.showSearch = false;
    this.query = '';
    this.filter.searchTerm = '';
  }

  onSearchChange(query: string): void {
    this.searchSubject.next(query);
  }

  ngOnDestroy(): void {
    this.ngUnsubscribe$.next(true);
    this.ngUnsubscribe$.complete();
    sessionStorage.removeItem('genieProfilActiveTabIndex');
  }
}
