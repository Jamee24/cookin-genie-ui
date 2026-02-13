import { Component, OnDestroy, OnInit } from '@angular/core';
import { Subject } from 'rxjs';
import { IDietaryModel, IFilterModel } from '../../model/cuisine';
import { MenuService } from '../../services/menu.service';
import { ToastrService } from 'ngx-toastr';
import { Guid } from 'guid-typescript';
import { debounceTime, distinctUntilChanged, takeUntil } from 'rxjs/operators';

@Component({
  selector: 'app-dietaries',
  templateUrl: './dietaries.component.html',
  styleUrls: ['./dietaries.component.scss'],
})
export class DietariesComponent implements OnInit, OnDestroy {
  public searchQueryChanged: Subject<string> = new Subject<string>();
  public model = {} as IDietaryModel;
  public isTextBoxDisable = true;
  public filterModel = {} as IFilterModel;
  public totalRecords = 0;
  public isEdit = false;
  public hasNoDataFound = false;
  public dietaryCollection = [];
  private ngUnsubscribe$ = new Subject();
  public filteredData = [];
  public editId: any = null;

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
        this.getDietaryRestriction();
      });
  }

  ngOnInit(): void {
    this.model.id = Guid.createEmpty().toString();
    this.model.sequenceNo = 1;
    this.filterModel.page = 1;
    this.filterModel.perPage = 10;
    this.filterModel.name = '';
    this.getDietaryRestriction();
  }

  searchByName(text): void {
    this.searchQueryChanged.next(text);
  }

  updateDietary(item: any): void {
    this.editId = item.dietaryId;
    this.model.id = item.dietaryId;
    this.model.name = item.name;
    this.isEdit = true;
    this.isTextBoxDisable = false;
  }

  onSubmit(): void {
    var mod = {
      id: this.model.id,
      dietary: this.model.name,
    };
    this.menuService
      .PostDietary(mod)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((res) => {
        if (res?.data) {
          this.alertService.success('Dietary updated successfully!');
          this.isTextBoxDisable = true;
        }
        this.resetForm();
        this.getDietaryRestriction();
      });
  }

  getDietaryRestriction(): void {
    this.menuService
      .getDietaryRestriction(this.filterModel)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((result) => {
        this.dietaryCollection = result?.data;
        this.totalRecords =
          this.dietaryCollection.length > 0
            ? this.dietaryCollection[0].totalRecord
            : 0;
        this.hasNoDataFound = this.dietaryCollection.length > 0 ? false : true;
      });
  }

  resetForm(): void {
    this.model = {} as IDietaryModel;
    this.model.id = Guid.createEmpty().toString();
    this.model.sequenceNo = 1;
    this.isEdit = false;
    this.isTextBoxDisable = true;
  }

  loadPage(page: number): void {
    this.filterModel.page = page;
    this.getDietaryRestriction();
  }

  ngOnDestroy(): void {
    this.ngUnsubscribe$.next(true);
    this.ngUnsubscribe$.complete();
  }
}
