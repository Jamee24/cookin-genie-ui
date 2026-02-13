import {
  Component,
  OnInit,
  ChangeDetectorRef,
  Renderer2
} from '@angular/core';
import { takeUntil } from 'rxjs/internal/operators/takeUntil';
import { Subject } from 'rxjs/internal/Subject';
import { MenuService } from '../../services/menu.service';
import { debounceTime, distinctUntilChanged } from 'rxjs/operators';
import { ToastrService } from 'ngx-toastr';
import { Media, SlideInOutAnimation } from '@cookingenie/utility';
import { DomSanitizer } from '@angular/platform-browser';

@Component({
  selector: 'app-menus',
  templateUrl: './menus.component.html',
  styleUrls: ['./menus.component.scss'],
  animations: [SlideInOutAnimation],
})
export class MenusComponent implements OnInit {
  // public tempData: any = (data as any).default;
  public ngUnsubscribe$ = new Subject();
  public hasBulkModalVisible = false;
  public isFiltersApplied = false;
  public menuCollection = [];
  public genieCollection = [];
  public tagCollection = [];
  public cusineCollection = [];
  public dishCollection = [];
  public filters = {
    PerPage: 10,
    Page: 1,
    TextSearch: '',
    Dish: [],
    Cuisine: [],
    Genie: [],
    Tag: [],
    Portion: null,
    Status: null,
  };
  public pagingModel = { pageSize: 10, totalRecords: 0, currentPage: 1 };
  public checkedList = [];
  public hasMenuNameUpdate = -1;
  public hasPortionEditFlag = -1;
  public hasDishEditFlag = -1;
  public previousPage = 1;
  public searchCode: any;
  filterdishlist = [];
  filterCuisinelist = [];
  filterGenielist = [];
  filterTaglist = [];
  public hasNoDataFound = false;
  public searchQueryChanged: Subject<string> = new Subject<string>();
  private portionMaxSize = 16;
  public portionSizeList = [];
  public pagingDisabled: boolean = false;

  constructor(
    private alertService: ToastrService,
    private menuService: MenuService,
    private cdr: ChangeDetectorRef,
    private renderer: Renderer2,
    private mediaService: Media,
    private sanitizer: DomSanitizer
  ) {
    this.searchQueryChanged
      .pipe(
        debounceTime(1000),
        distinctUntilChanged(),
        takeUntil(this.ngUnsubscribe$)
      )
      .subscribe((res) => {
        this.filters.TextSearch = res;
        this.getMenuItemList();
      });
  }

  ngOnInit(): void {
    this.getGenies();
    this.getCusine();
    this.getDish();
    this.getTagList();
    this.getPortionSizeList();
    // this.menuCollection = this.tempData.data.collection;
    this.getMenuItemList();
  }
  loadPage(page: number): void {
    this.pagingDisabled = true;
    if (page != this.filters.Page) {
      this.previousPage = page;
      this.filters.Page = page;
      this.getMenuItemList();
    }
  }
  getMenuItemList() {
    this.menuService.getMenuItemList(this.filters).subscribe((result) => {
      this.menuCollection = result?.data?.collection;
      this.menuCollection.forEach((p) => {
        p.portionPriceDetail?.forEach((item) => {
          item.updatePrice = item.updatePrice.toFixed(2);
        });
      });
      this.pagingModel.currentPage = this.filters.Page;
      this.pagingModel.totalRecords = result?.data?.totalRecords;
      this.pagingModel.pageSize = 10;
      this.hasNoDataFound = this.menuCollection.length > 0 ? false : true;
      this.pagingDisabled = false;
    });
  }

  getTagList(): void {
    this.menuService
      .getTagList()
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((res) => {
        this.tagCollection = res?.data;
      });
  }

  getPortionSizeList(): void {
    this.menuService
      .GetPortionSizeList()
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((res) => {
        this.portionSizeList = res?.data;
      });
  }

  // GET GENIES LISTING
  getGenies(): void {
    this.menuService
      .GetGenies()
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((res) => {
        this.genieCollection = res?.data;
      });
  }
  // GET CUSINES
  getCusine(): void {
    this.menuService
      .GetCusine()
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((res) => {
        this.cusineCollection = res?.data;
      });
  }
  // GET DISH
  getDish(): void {
    this.menuService
      .GetDish()
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((res) => {
        this.dishCollection = res?.data;
      });
  }

  trackByFn(item: any): void {
    return item;
  }

  // ON CHECKBOX CHANGE EVENT
  onCheckboxChange(option, event): void {
    if (event.target.checked) {
      this.checkedList.push(option);
    } else {
      const filteredChecklist = this.checkedList.filter(
        (x) => x.menuId !== option.menuId
      );
      this.checkedList = filteredChecklist;
      // for (let i = 0; i < this.menuCollection.length; i++) {
      //   if (this.checkedList[i].menuId == option.menuId) {
      //     this.checkedList.splice(i, 1);
      //   }
      // }
    }
  }
  searchByCode(text): void {
    this.searchQueryChanged.next(text);
  }
  toggleMenuNameInlineEditor(item, id): void {
    this.hasMenuNameUpdate = id;
  }

  openInlineEditor(item, id, portion): void {
    this.hasPortionEditFlag = portion;
    this.hasDishEditFlag = id;

    this.menuCollection.forEach((x) => {
      x.portionPriceDetail?.forEach((p) => {
        p.updatePrice = p.archivePrice;
      });
    });
  }

  update(item, portionItem, id, portion) {
    var updatePrice = Number(portionItem.updatePrice);
    var archivedPrice = portionItem.archivePrice;
    var portionSize = portion;

    let model = {
      DishId: item.dishId,
      UpdatedPrice: updatePrice,
      ArchivedPrice: archivedPrice,
      PortionSize: portionSize,
    };
    this.menuService.menuItemPriceArchive(model).subscribe((result) => {
      this.alertService.success('Price updated successfully.');
      this.hasMenuNameUpdate = -1;
      this.hasPortionEditFlag = -1;
      this.hasDishEditFlag = -1;
      this.getMenuItemList();
    });
  }

  updateName(item) {
    if (!item.menuName?.trim()) {
      this.alertService.error('Please enter name');
      return;
    }
    let model = {
      Name: item.menuName,
      Id: item.dishId,
    };
    this.menuService.updateMenuItemName(model).subscribe((result) => {
      this.alertService.success('Name updated successfully.');
      this.hasMenuNameUpdate = -1;
      this.getMenuItemList();
    });
  }

  openBulkUpdateModal(): void {
    this.hasBulkModalVisible = true;
    document.body.classList.add('overflow-hidden');
  }

  closeAsideComponent(event): void {
    if (event.apiCalled) {
      this.getMenuItemList();
      this.checkedList = [];
    }
    this.hasBulkModalVisible = event.isClose;
    document.body.classList.remove('overflow-hidden');
  }

  searchParam() {
    this.filterCuisinelist = [];
    this.filterdishlist = [];
    this.filterTaglist = [];
    this.filterGenielist = [];
    if (this.filters.Dish.length > 0) {
      for (let i = 0; i < this.filters.Dish.length; i++) {
        let item = this.dishCollection.find(
          (m) => m.value == this.filters.Dish[i]
        );
        this.filterdishlist.push(item);
      }
    }
    if (this.filters.Cuisine.length > 0) {
      for (let i = 0; i < this.filters.Cuisine.length; i++) {
        let item = this.cusineCollection.find(
          (m) => m.value == this.filters.Cuisine[i]
        );
        this.filterCuisinelist.push(item);
      }
    }

    if (this.filters.Genie.length > 0) {
      for (let i = 0; i < this.filters.Genie.length; i++) {
        let item = this.genieCollection.find(
          (m) => m.value == this.filters.Genie[i]
        );
        this.filterGenielist.push(item);
      }
    }

    if (this.filters.Tag.length > 0) {
      for (let i = 0; i < this.filters.Tag.length; i++) {
        let item = this.tagCollection.find(
          (m) => m.value == this.filters.Tag[i]
        );
        this.filterTaglist.push(item);
      }
    }
    this.getMenuItemList();
    this.isFiltersApplied = true;
  }

  removetagFilter(id) {
    let index = this.filters.Tag.map((x) => {
      return x;
    }).indexOf(id);
    this.filters.Tag.splice(index, 1);
    this.filters.Tag = [...this.filters.Tag];
    let indexcust = this.filterTaglist
      .map((x) => {
        return x.value;
      })
      .indexOf(id);
    this.filterTaglist.splice(indexcust, 1);
    this.getMenuItemList();
  }

  removeGenieFilter(id) {
    let index = this.filters.Genie.map((x) => {
      return x;
    }).indexOf(id);
    this.filters.Genie.splice(index, 1);
    this.filters.Genie = [...this.filters.Genie];
    let indexcust = this.filterGenielist
      .map((x) => {
        return x.value;
      })
      .indexOf(id);
    this.filterGenielist.splice(indexcust, 1);
    this.getMenuItemList();
  }

  removeCuisineFilter(id) {
    let index = this.filters.Cuisine.map((x) => {
      return x;
    }).indexOf(id);
    this.filters.Cuisine.splice(index, 1);
    this.filters.Cuisine = [...this.filters.Cuisine];
    let indexcust = this.filterCuisinelist
      .map((x) => {
        return x.value;
      })
      .indexOf(id);
    this.filterCuisinelist.splice(indexcust, 1);
    this.getMenuItemList();
  }

  removeDishFilter(id) {
    let index = this.filters.Dish.map((x) => {
      return x;
    }).indexOf(id);
    this.filters.Dish.splice(index, 1);
    this.filters.Dish = [...this.filters.Dish];
    let indexcust = this.filterdishlist
      .map((x) => {
        return x.value;
      })
      .indexOf(id);
    this.filterdishlist.splice(indexcust, 1);
    this.getMenuItemList();
    this.cdr.detectChanges();
  }

  removePortionFilter() {
    this.filters.Portion = null;
    this.getMenuItemList();
  }

  removeStatusFilter(): void {
    this.filters.Status = null;
  }

  clearAllFilters() {
    this.filters.Cuisine = [];
    this.filters.Dish = [];
    this.filters.Genie = [];
    this.filters.Tag = [];
    this.filters.Portion = null;
    this.filters.Status = null;
    this.filters.Page = 1;
    this.filters.PerPage = 10;

    this.filterdishlist = [];
    this.filterCuisinelist = [];
    this.filterGenielist = [];
    this.filterTaglist = [];
    this.getMenuItemList();
  }

  // DESTROY EVENT
  ngOnDestroy(): void {
    this.ngUnsubscribe$.next(true);
    this.ngUnsubscribe$.complete();
  }
}
