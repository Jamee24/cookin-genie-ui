import { Component, OnInit, ViewChild } from '@angular/core';
import { MealPrepService, MEAL_PREP_STATUS } from '@cookingenie/utility';
import { BsDropdownDirective } from 'ngx-bootstrap/dropdown';
import * as data from '../../../../../assets/json/meal-prep.json';
import { IGenieViewModel } from '../../../../admin-module/combos/components/Filter/Model/IGenieViewModel';

@Component({
  selector: 'app-meal-prep-list',
  templateUrl: './meal-prep-list.component.html',
  styleUrls: ['./meal-prep-list.component.scss'],
})
export class MealPrepListComponent implements OnInit {
  @ViewChild('genieDropdown') genieDropdown!: BsDropdownDirective;
  public mealPrepStatus = MEAL_PREP_STATUS;
  public activeTabStatus = MEAL_PREP_STATUS.Approved;
  public groupView = false;
  public filterModel = {
    genieId: [],
    groupBy: false,
    statusId: 3,
    genieName: null,
  };
  public genieCollection = [];
  public genieAppliedFilter = [];
  public mealPrepCollection: any = [];
  public approvedCount = 0;
  public draftCount = 0;
  genieGroupByCollection: any;
  public paginationPageNo: any;
  removeCheckBox: boolean = true;
  geniePipeFilter: IGenieViewModel[] = [];
  searchText: string = '';
  public pagingDisabled: boolean = false;

  constructor(private mealPrepService: MealPrepService) {}

  ngOnInit(): void {
    this.getGenies();
    this.getMealPrepList(1);
  }

  onChangeTab(statusId: number): void {
    this.activeTabStatus = statusId;
    this.filterModel.statusId = statusId;
    this.getMealPrepList(1);
  }

  getMealPrepList(page: number): void {
    const model = {
      Page: page,
      PerPage: 10,
      StatusId: this.filterModel.statusId,
      GroupBy: this.filterModel.groupBy,
      GenieIdCollection: this.filterModel.genieId,
    };
    this.mealPrepService.mealPrepAdminList(model).subscribe((res) => {
      this.paginationPageNo = res?.data?.pagingModel?.currentPage;
      this.genieGroupByCollection = res == null ? [] : res?.data;
      this.mealPrepCollection =
        this.genieGroupByCollection == null ? [] : this.genieGroupByCollection;
      this.approvedCount = res?.data?.approvedCount;
      this.draftCount = res?.data?.draftCount;
      this.pagingDisabled = false;
    });
  }

  getGenies(): void {
    this.mealPrepService
      .getAllGenieOfMealPrep(this.filterModel.genieName)
      .subscribe((res) => {
        this.genieCollection = res?.data;
        this.genieCollection.forEach((x) => {
          if (x.imagePath == '') {
            x.imagePath = './assets/images/defaul_user.jpg';
          } else {
            x.imagePath = x.imagePath;
          }
        });
        this.geniePipeFilter = res;
      });
  }

  applyGenieFilter(): void {
    if (this.filterModel.genieId && this.filterModel.genieId.length > 0) {
      const filterByReference = (arr1, arr2) => {
        let res = [];
        res = arr1.filter((el) => {
          return arr2.find((element) => {
            return element === el.genieId;
          });
        });
        return res;
      };
      this.genieAppliedFilter = filterByReference(
        this.genieCollection,
        this.filterModel.genieId
      );
    }
  }

  removeGenieFilter() {
    this.genieAppliedFilter = [];
    this.filterModel.genieId = [];
    this.removeCheckBox = false;
    this.genieCollection.forEach((x) => {
      x.isSelected = false;
    });
    this.getMealPrepList(1);
  }

  clearAllFilters() {
    this.genieAppliedFilter = [];
    this.filterModel.genieId = [];
    this.getMealPrepList(1);
    this.searchText = '';
    this.getGenies();
  }

  handleFilterGroupBy(event): void {
    this.groupView = event.target.checked;
    this.filterModel.groupBy = event.target.checked;
    this.getMealPrepList(1);
  }

  selectGenieFilter(item: any): void {
    if (item.isSelected) {
      let findIndex = this.filterModel.genieId.findIndex(
        (x) => x == item.genieId
      );
      if (findIndex == -1) {
        this.filterModel.genieId.push(item.genieId);
      }
    } else {
      let findIndex = this.filterModel.genieId.findIndex(
        (x) => x == item.genieId
      );
      if (findIndex > -1) {
        this.filterModel.genieId.splice(findIndex, 1);
      }
    }
    this.getMealPrepList(1);
    setTimeout(() => {
      this.genieDropdown.hide();
    }, 100);
  }

  updatecount(event: any): void {
    this.getMealPrepList(1);
  }

  loadPage(page: number): void {
    this.pagingDisabled = true;
    if (page != this.paginationPageNo) {
      this.paginationPageNo = page;
      this.getMealPrepList(page);
    }
  }
}
