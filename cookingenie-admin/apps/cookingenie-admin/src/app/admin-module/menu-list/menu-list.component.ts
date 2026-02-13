import { Component, OnInit, Output, Input, EventEmitter } from '@angular/core';
import { GenieService, DefaultPageSize, MenuItemsService, EditProfileBarService } from '@cookingenie/utility';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-menu-list',
  templateUrl: './menu-list.component.html',
  styleUrls: [
    './profile.scss',
    './menu-list.component.scss',
  ],
})
export class MenuListComponent implements OnInit {
  trFlag = -1;
  @Input('InputGenieId') genieId;
  @Output() menuId = new EventEmitter<any>();
  dishes = [];

  showRadio: any;
  Id: any;
  PageNumber: number = 1;
  dataList: any;
  paging = { totalRecords: 0 };
  previousPage: number = 1;
  filter: any = { Name: '', PerPage: DefaultPageSize, Page: 1 };
  public pagingDisabled: boolean = false;

  constructor(
    private menuItemsService: MenuItemsService,
    private genieService: GenieService,
    private _editProfileBarService: EditProfileBarService,
    private _alertService: ToastrService
  ) {}

  ngOnInit() {
    this.getMenuItems();
  }
  ngOnChanges() {
    this.menuItemsService.setGenieMenuListView(this.genieId);
  }
  getCheckboxId(id) {
    this.menuId.emit(id);
  }

  deleteMenuItem(menuItemId: any) {
    this.menuItemsService.delete(menuItemId).subscribe((result) => {
      this.menuItemsService.setGenieMenuListView(this.genieId);
      this.genieService.setGenieProfileHeaderView(this.genieId);
    });
  }
  openToggleBarEditMenuItem(menuItemId: any) {
    this._editProfileBarService.toggleEditBar({
      id: menuItemId,
      flag: true,
      edit: 'editMenuItem',
    });
  }
  getMenuItems() {
    this.menuItemsService.pendingMenuItems(this.filter).subscribe((result) => {
      this.dataList = result?.data;
      this.pagingDisabled = false
    });
  }
  loadPage(page: number) {
    this.pagingDisabled = true;
    if (page != this.filter.PerPage) {
      this.previousPage = page;
      this.filter.Page = page;
      this.getMenuItems();
    }
  }

  approveDish(menuItemId: any, status: any, name: any) {
    var model = {
      DishId: menuItemId,
      ApproveStatus: status,
    };
    this.menuItemsService.changeApproveStatus(model).subscribe((result) => {
      if (status) {
        this._alertService.success(name + ' has been approved successfully');
      } else {
        this._alertService.success(name + ' has been rejected successfully');
      }
      this.getMenuItems();
    });
  }

  toggleTrFun(ind) {
    this.trFlag = ind;
  }
}
