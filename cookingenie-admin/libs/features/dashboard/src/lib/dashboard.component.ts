/* eslint-disable @typescript-eslint/no-explicit-any */
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DashboardService, OrderViewSidebarService, GenieService, ApplicationConstant, RoleTypes, WindowRef } from '@cookingenie/utility';
import { DatePipe } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import {
  FormControl,
  Validators,
  FormsModule,
  ReactiveFormsModule,
  FormGroup,
  FormBuilder,
} from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import * as moment from 'moment';
import { DashboardFilterComponent } from '@cookingenie/dashboard-filters';
import { TotalRecordsComponent } from '@cookingenie/ui';
import { PaginationModule } from 'ngx-bootstrap/pagination';
import { NgxMaskDirective, NgxMaskPipe, provideNgxMask } from 'ngx-mask';
import { OrderDetailViewComponent } from '@cookingenie/dialog';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule, RouterModule, DashboardFilterComponent, FormsModule, ReactiveFormsModule, TotalRecordsComponent, PaginationModule, NgxMaskPipe, NgxMaskDirective, OrderDetailViewComponent
  ],
  providers: [
    provideNgxMask()
  ],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss',
})
export class DashboardComponent implements OnInit {
  private roleTypes = RoleTypes;
  private permissions = ApplicationConstant.GlobalPermissions;
  public filter: any;
  public dashBoard: any;
  public returnedOrdersArrary: any[] = [];
  public flyers: any;
  public newFilter: any = { day: null, date: [] };
  public orderViewBar = false;
  public orderPagingModel = { pageSize: 10, totalRecords: 0, currentPage: 1 };
  public orders: any[] = [];
  public previousPage = 1;
  public genieList: any;
  public geniePagingModel: any;
  public genieCount = 0;
  public dishCount = 0;
  public marketingChannelCount = 0;
  public totalRevenue = 0;
  public nonCancelledRecords = 0;
  public hasNewOrderSectionHide = false;
  public minimumorder = 0;
  public dynamicForm!: FormGroup;
  public dishRestriction!: FormGroup;
  submitted = false;
  id: any;
  getResult: any;
  interviewList: any;
  public pagingDisabled: boolean = false;
  public geniePagingDisabled: boolean = false;

  constructor(
    private formBuilder: FormBuilder,
    private orderViewSidebarService: OrderViewSidebarService,
    private dashboard: DashboardService,
    private datePipe: DatePipe,
    private router: Router,
    private genieService: GenieService,
    private alertService: ToastrService
  ) {
    this.orderViewSidebarService.orderViewSubjectObs.subscribe(
      (f) => (this.orderViewBar = f.flag)
    );
  }

  ngOnInit(): void {
    if (
      WindowRef.identity &&
      WindowRef.identity.roleId === this.roleTypes.SubAdmin
    ) {
      const isPresent = WindowRef.identity.permissionList.some(
        (el: any) => el.id === this.permissions.Order
      );
      if (!isPresent) {
        this.hasNewOrderSectionHide = true;
      }
    }
    this.createDynamicForm();
    this.globalminimumordervalue();
    this.getglobalmaxCategoryValue();
  }
  createDynamicForm(): void {
    this.dynamicForm = this.formBuilder.group({
      minimumorder: new FormControl(null, [
        Validators.min(50),
        Validators.max(999),
        Validators.required,
      ]),
    });
    this.dishRestriction = this.formBuilder.group({
      maxCategory: new FormControl(null, [Validators.required]),
      maxDish: new FormControl(null, [Validators.required]),
    });
  }

  get f() {
    return this.dynamicForm.controls;
  }
  globalminimumordervalue() {
    this.dashboard.getglobalminimumordervalue().subscribe((result) => {
      this.dynamicForm.patchValue({
        minimumorder: result.data.toFixed(2),
      });
    });
  }
  submitDishrestriction(): void {
    if (this.dishRestriction.valid) {
      const model = {
        Id: this.getResult.id,
        maxCategoryAllowed: Math.trunc(this.dishRestriction.value.maxCategory),
        MaxDishAllowed: Math.trunc(this.dishRestriction.value.maxDish),
      };
      this.dashboard.updateglobalmaxCategoryValue(model).subscribe(() => {
        this.alertService.success('Value has been updated successfully');
      });
    }
  }
  submit() {
    this.submitted = true;
    if (this.dynamicForm.valid) {
      this.dashboard
        .updateglobalminimumordervalue(
          Math.trunc(this.dynamicForm.value.minimumorder)
        )
        .subscribe(() => {
          this.alertService.success('Amount has been updated successfully');
        });
    }
  }

  get fb() {
    return this.dishRestriction.controls;
  }

  getglobalmaxCategoryValue() {
    this.dashboard.getglobalmaxCategoryValue().subscribe((result) => {
      this.getResult = result.data;
      this.dishRestriction.patchValue({
        Id: result.data.id,
        maxCategory: result.data.maxCategoryAllowed.toFixed(),
        maxDish: result.data.maxDishAllowed.toFixed(),
      });
    });
  }

  getGenieAndDishStats(page: number): void {
    this.newFilter.perPage = 10;
    this.newFilter.page = page;
    this.genieService.getDashboardStats(this.newFilter).subscribe((result) => {
      this.genieList = result.data.genieList;
      this.geniePagingModel = result.data.pagingModel;
      this.genieCount = this.geniePagingModel.totalRecords;
      this.dishCount = result.data.dishCount;
      this.geniePagingDisabled = false;
    });
  }

  getUpcominInterviews(): void {
    this.genieService.getInterviews(this.filter).subscribe((result) => {
      this.interviewList = result.data.interviewList.slice(0, 5);
    });
  }

  getFlyerList(): void {
    this.dashboard.getFlyerList(this.filter).subscribe((result) => {
      this.flyers = result.data;
    });
  }

  getDashboardView(page: number): void {
    this.filter.page = page;
    this.filter.perPage = 10;
    this.totalRevenue = 0;
    this.nonCancelledRecords = 0;
    this.marketingChannelCount = 0;
    this.dashboard.dashBoardView(this.filter).subscribe((result) => {
      this.dashBoard = result.data.orderList;
      this.totalRevenue = result.data.totalRevenue;
      this.nonCancelledRecords = result.data.nonCancelledRecords;
      this.dashBoard.forEach((value: any) => {
        if (value.modeType != null && value.modeType != '') {
          this.marketingChannelCount++;
        }
      });
      this.orderPagingModel.currentPage = 1;
      if (this.dashBoard) {
        this.orderPagingModel = result.data.pagingModel;
        this.orders = this.dashBoard;
        this.returnedOrdersArrary = this.orders;
      }
      this.pagingDisabled = false;
    });
  }

  loadPage(page: number): void {
    this.pagingDisabled = true;
    this.getDashboardView(page);
  }
  loadGeniePage(page: number): void {
    this.geniePagingDisabled = true;
    this.getGenieAndDishStats(page);
  }

  getDataFilter(value: any): void {
    this.filter = value;
    this.newFilter.day = value.day;
    if (value.date != null) {
      this.newFilter.date[0] = moment(this.filter.date[0])
        .utcOffset(0, true)
        .format();
      this.newFilter.date[1] = moment(this.filter.date[1])
        .utcOffset(0, true)
        .format();
    } else {
      this.newFilter.date = [];
    }
    this.filter.date = this.newFilter.date;
    this.getDashboardView(1);
    this.getGenieAndDishStats(1);
    this.getFlyerList();
    this.getUpcominInterviews();
  }

  genieProfile(genieId: any): void {
    //this.router.navigate(['/profile', genieId]);
    // this.router.navigate(['/genie/profile', genieId, 1]);
    this.router.navigate(['/genie/profile/', genieId]);
  }

  genieProfileActive(item: any): void {
    //this.router.navigate(['/profile', genieId]);
    this.router.navigate(['/genie/profile/', item.genieId]);
    // if (item.statusId == true && item.isApproved == false) {
    //   this.router.navigate(['/genie/profile', item.genieId, 2]);
    // }
    // else if (item.statusId == true && item.isApproved == true) {
    //   this.router.navigate(['/genie/profile', item.genieId, 4]);
    // }
    // else {
    //    this.router.navigate(['/genie/profile', item.genieId, 2]);
    // }
  }

  viewOrderDetail(customerId: any, orderId: any): void {
    this.orderViewSidebarService.toggleEditBar({
      orderId,
      customerId,
      flag: true,
    });
  }

  customerProfile(customerId: any): void {
    this.router.navigate(['/Customerprofile', customerId]);
  }
}
