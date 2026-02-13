import { takeUntil, debounceTime, distinctUntilChanged } from 'rxjs/operators';
import { Component, OnInit, OnDestroy } from '@angular/core';
import { Subject } from 'rxjs/internal/Subject';
import { Guid } from 'guid-typescript';
import {
  ICGCModel,
  IFilterModel,
  IInsertCGCommissionModel,
} from '../../model/cgcommision.model';
import { ManageCGCommissionService } from '../../services/manage-cgcommision.service';
import { NgForm } from '@angular/forms';
@Component({
  selector: 'app-manage-cgcommission',
  templateUrl: './manage-cgcommission.component.html',
  styleUrls: ['./manage-cgcommission.component.scss'],
})
export class ManageCGCommissionComponent implements OnInit, OnDestroy {
  public ngUnsubscribe$ = new Subject();
  public model = {} as ICGCModel;
  public insertModel = {} as IInsertCGCommissionModel;
  public filterModel = {} as IFilterModel;
  public cgcCollection = [];
  public totalRecords = 0;
  public searchQueryChanged: Subject<string> = new Subject<string>();
  public isEdit = false;
  public hasNoDataFound = false;
  public lkValueType = 1;
  public decimalAccept = 2;
  public pagingDisabled: boolean = false;
  public submitted = false;

  constructor(private cgcService: ManageCGCommissionService) {
    this.searchQueryChanged.pipe(debounceTime(1000), distinctUntilChanged(), takeUntil(this.ngUnsubscribe$)).subscribe(() => {
      this.filterModel.page = 1;
      this.getCGCommisions();
    });
  }

  ngOnInit(): void {
    this.model.globalCommissionId = Guid.createEmpty().toString();
    this.model.lkValueType = this.lkValueType;
    this.filterModel.page = 1;
    this.filterModel.perPage = 10;
    this.insertModel.commissionType = 1;
    this.getCGCommisions();
  }

  handleLkValueType(type): void {
    this.lkValueType = type;
    this.decimalAccept = 2;
    if (this.model.cgCommission) {
      this.model.cgCommission = Math.round(this.model.cgCommission);
    }
  }
  getCGCommisions(): void {
    this.cgcService
      .GetGlobalCommissions(this.filterModel)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((res) => {
        if (res?.data) {
          this.cgcCollection = res?.data?.collection;
          this.totalRecords = res?.data?.totalRecords;
          this.hasNoDataFound = res?.data?.collection.length > 0 ? false : true;
        }
        this.pagingDisabled = false;
      });
  }

  updateCGC(item: any): void {
    this.insertModel.commission = item.commission.toFixed(2);
    this.insertModel.commissionType = item.commissionType;
    this.isEdit = true;
  }

  onSubmit(form: NgForm): void {
    this.submitted = true;
    this.cgcService.insertCGCommission(this.insertModel).pipe(takeUntil(this.ngUnsubscribe$)).subscribe((result) => {
      form.resetForm();
      this.filterModel.page = 1;
      this.filterModel.perPage = 10;
      this.isEdit = false;
      this.resetForm(form);
      this.getCGCommisions();
    });
  }

  resetForm(form: NgForm): void {
    form.resetForm();
    this.insertModel.commission = '';
    this.insertModel.commissionType = 0;
    this.isEdit = false;
    setTimeout(() => {
      this.handleLkValueType(1);
      this.insertModel.commissionType = 1;
      this.submitted = false;
    }, 500);
  }

  loadPage(page: number): void {
    this.pagingDisabled = true;
    this.filterModel.page = page;
    this.getCGCommisions();
  }

  ngOnDestroy(): void {
    this.ngUnsubscribe$.next(true);
    this.ngUnsubscribe$.complete();
  }
}
