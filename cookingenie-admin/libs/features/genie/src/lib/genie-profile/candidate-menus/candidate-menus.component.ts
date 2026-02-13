import { Component, Input, OnDestroy, OnInit } from '@angular/core';
import { Guid } from 'guid-typescript';
import { Subject , takeUntil} from 'rxjs';
import { Media, GenieService, DefaultPageSize, SlideInOutAnimation, MenuItemsService } from '@cookingenie/utility';

@Component({
  selector: 'app-candidate-menus',
  templateUrl: './candidate-menus.component.html',
  styleUrls: ['./candidate-menus.component.scss'],
  animations: [SlideInOutAnimation],
})
export class CandidateMenusComponent implements OnInit, OnDestroy {
  @Input() genieId = Guid.EMPTY;
  public filter: any = { genieId: '', perPage: DefaultPageSize, page: 1 };
  public menusCollection: any;
  public noDataFound = false;
  public menuModelId = null;
  public hasGenieMenuModalVisible = false;
  // public availablePortion = '';
  public pagingModel = {
    currentPage: 1,
    pageSize: DefaultPageSize,
    totalRecords: 0,
  };
  public dishModalViewOnlyMode = true;
  private ngUnsubscribe$ = new Subject();
  public pagingDisabled: boolean = false;

  constructor(
    private menuItemsService: MenuItemsService,
    private fileService: Media,
    private genieService: GenieService
  ) { }

  ngOnInit(): void {
    this.filter.genieId = this.genieId ? this.genieId : Guid.EMPTY;
    if (this.filter.genieId != Guid.EMPTY) {
      this.getMenuItems();
    }
  }
  //getFilePathUrl(index, x,collection) {
  //  var filePath = null;
  //  var model = {
  //    "contentId": x.id,
  //    "contentPath": x.filePath
  //  }
  //  var finalModel = {
  //    "collection": [model]
  //  }
  //  this.fileService.getFileUrl(finalModel).pipe(takeUntil(this.ngUnsubscribe$)).subscribe(x => {
  //    filePath = x?.data[0]?.renderViewPath;
  //    collection[index].srcFilePath = filePath;
  //  });

  //}
  getMenuItems(): void {
    this.menuItemsService
      .GetDishList(this.filter)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((res) => {
        if (res) {
          this.menusCollection = res?.data;
          if (res?.data?.collection?.length > 0) {
            this.noDataFound = false;
            //this.menusCollection.collection.forEach(y => {
            //  var filePath = null;
            //  var model = {
            //    "contentId": y.id,
            //    "contentPath": y.filePath
            //  }
            //  var finalModel = {
            //    "collection": [model]
            //  }
            //  this.fileService.getFileUrl(finalModel).pipe(takeUntil(this.ngUnsubscribe$)).subscribe(x => {
            //    filePath = x?.data[0]?.renderViewPath;
            //    y.srcFilePath = filePath;
            //  });

            //})
          } else {
            this.noDataFound = true;
          }
          this.pagingModel = res?.data?.pagingModel;
        }
        this.pagingDisabled = false;
      });
  }

  openDishViewModal(id: string): void {
    this.hasGenieMenuModalVisible = !this.hasGenieMenuModalVisible;
    this.menuModelId = id == null ? Guid.EMPTY : id;
    this.dishModalViewOnlyMode = id == null ? false : true;
    document.body.classList.add('overflow-hidden');
  }

  closeAsideComponent(event): void {
    if (event.apiCalled) {
      this.getMenuItems();
    }
    const model = {
      apicalled: true,
    };
    this.genieService.updateAllowButtonStatusSubject.next(model);
    this.hasGenieMenuModalVisible = event.isClose;
    document.body.classList.remove('overflow-hidden');
  }

  onChangePageSize(event: any): void {
    this.filter.perPage = this.pagingModel.pageSize;
    setTimeout(() => {
      this.getMenuItems();
    }, 500);
  }

  loadPage(page: number): void {
    this.pagingDisabled = true;
    this.pagingModel.currentPage = page;
    this.filter.page = page;
    this.getMenuItems();
  }

  parseIngredients(items: any) {
    return JSON.parse(items);
  }

  isJson(str) {
    try {
      JSON.parse(str);
    } catch (e) {
      return false;
    }
    return true;
  }

  ngOnDestroy(): void {
    this.ngUnsubscribe$.next(true);
    this.ngUnsubscribe$.complete();
  }
}
