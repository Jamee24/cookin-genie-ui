import { Component, Input, OnInit, ViewChild } from '@angular/core';
import { forEach } from 'lodash-es';
import { BsDropdownDirective } from 'ngx-bootstrap/dropdown';
import { Subject } from 'rxjs';
import { debounceTime, distinctUntilChanged, takeUntil } from 'rxjs/operators';
import * as data from '../../../../../assets/json/genies.json';
import { ComboService } from '@cookingenie/utility';
import { IGenieViewModel } from '../Filter/Model/IGenieViewModel';

@Component({
  selector: 'app-combos-list',
  templateUrl: './combos-list.component.html',
  styleUrls: ['./combos-list.component.scss'],
})
export class CombosListComponent implements OnInit {
  @ViewChild('genieDropdown') genieDropdown!: BsDropdownDirective;
  private tempData: any = (data as any).default;
  public activeTab = 1;
  public groupView = false;
  public filterModel = {
    personsMin: null,
    personsMax: null,
    persons: null,
    priceMin: null,
    priceMax: null,
    price: null,
    genieId: [],
    groupBy: false,
    statusId: 2,
    genieName: null,
  };
  public paginationModel: any;
  public genieCollection = [];
  public genieAppliedFilter = [];
  ComboCollection: any = [];
  genieGroupByCollection: any;
  public paginationPageNo: any;
  Approved: any;
  Pending: any;
  comboDish: any;
  Draft: any;
  public ngUnsubscribe$ = new Subject();
  public totalRecords = 0;
  public hasNoDataFound = false;
  public genies: any = [];
  removeCheckBox: boolean = true;
  geniePipeFilter: IGenieViewModel[] = [];
  searchText: string = '';
  public pagingDisabled: boolean = false;

  constructor(private comboService: ComboService) {}

  ngOnInit(): void {
    this.genieCollection = this.tempData.collection;
    this.comboData(1);
    this.getGenies();
  }

  comboData(pageNo: number): void {
    if (sessionStorage.getItem('activetab')) {
      this.filterModel.statusId = 1;
      this.activeTab = 2;
    }
    if (sessionStorage.getItem('draft')) {
      this.filterModel.statusId = 4;
      this.activeTab = 3;
    }

    if (sessionStorage.getItem('pending')) {
      this.filterModel.statusId = 2;
      this.activeTab = 1;
    }

    sessionStorage.removeItem('activetab');
    sessionStorage.removeItem('draft');
    sessionStorage.removeItem('pending');

    const model = {
      Page: pageNo,
      PerPage: 10,
      StatusId: this.filterModel.statusId,
      groupBy: this.filterModel.groupBy,
      personMax: this.filterModel.personsMax,
      personMin: this.filterModel.personsMin,
      Persons: this.filterModel.persons,
      priceMax: this.filterModel.priceMax,
      priceMin: this.filterModel.priceMin,
      price: this.filterModel.price,
      genieIdColletion: this.filterModel.genieId,
    };
    this.comboService.getComboListing(model).subscribe((result) => {
      this.paginationPageNo = result?.data?.pagingModel?.currentPage;
      this.genieGroupByCollection = result == null ? [] : result?.data;
      this.ComboCollection =
        this.genieGroupByCollection == null ? [] : this.genieGroupByCollection;
      this.Approved = result?.data?.approvedCount;
      this.Pending = result?.data?.pendingcount;
      this.Draft = result?.data?.draftcount;
      this.paginationModel = result?.data?.pagingModel;
      if (!model.groupBy) {
        this.ComboCollection?.collection.forEach((item: any) => {
          item.dishName = item.dishName?.split('@');
          if (item.genieImagePath == '') {
            item.genieImagePath = './assets/images/defaul_user.jpg';
          } else {
            item.genieImagePath = item.genieImagePath;
          }
        });
      }
      this.pagingDisabled = false;
    });
  }

  getGenies(): void {
    this.comboService
      .getGenieOfCombos(this.filterModel.genieName)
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

  onFilter(value): void {
    this.filterModel.statusId = null;
    this.filterModel.personsMin = null;
    this.filterModel.personsMax = null;
    this.filterModel.persons = null;
    this.filterModel.genieId = null;
    this.filterModel.priceMax = null;
    this.filterModel.priceMin = null;
    this.filterModel.groupBy = null;
    this.filterModel.genieName = null;
  }

  toggleTab(num: number, status: any): void {
    this.activeTab = num;
    this.filterModel.persons = null;
    this.filterModel.personsMin = null;
    this.filterModel.personsMax = null;
    this.filterModel.persons = null;
    this.filterModel.genieId = [];
    this.filterModel.statusId = status;
    this.comboData(1);
  }

  selectNoOfPerson(min: any, max: any): void {
    this.filterModel.personsMin = min;
    this.filterModel.personsMax = max;
    this.filterModel.persons = null;
    this.comboData(1);
  }

  detechChangeNoOfPerson(event: number): void {
    this.filterModel.persons = event;
    this.filterModel.personsMin = null;
    this.filterModel.personsMax = null;
  }

  selectNoOfPrice(min: any, max: any): void {
    if (min > 0) {
      this.filterModel.priceMin = min;
      this.filterModel.priceMax = max;
      this.filterModel.price = null;
      this.comboData(1);
    }
  }

  detechChangeNoOfPrice(event: number): void {
    this.filterModel.price = event;
    this.filterModel.priceMin = null;
    this.filterModel.priceMax = null;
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
    this.comboData(1);
    setTimeout(() => {
      this.genieDropdown.hide();
    }, 100);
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

  loadPage(page: number): void {
    this.pagingDisabled = true;
    if (page != this.paginationPageNo) {
      this.paginationPageNo = page;
      this.comboData(page);
    }
  }

  clearAllFilters() {
    this.filterModel.persons = null;
    this.filterModel.personsMax = null;
    this.filterModel.personsMin = null;
    this.filterModel.price = null;
    this.filterModel.priceMax = null;
    this.filterModel.priceMin = null;
    this.genieAppliedFilter = [];
    this.filterModel.genieId = [];
    // this.removeCheckBox = false;
    this.comboData(1);
    this.searchText = ''
    this.getGenies();
  }

  handleFilterGroupBy(event): void {
    this.groupView = event.target.checked;
    this.filterModel.groupBy = event.target.checked;
    this.comboData(1);
  }
  updatecount(event: any): void {
    if (event.statusChange) {
      this.Approved = this.Approved + 1;
      this.Pending = this.Pending - 1;
    } else {
      if (this.activeTab === 1) {
        this.Pending = this.Pending - 1;
      } else {
        this.Approved = this.Approved - 1;
      }
    }
    if (
      this.genieGroupByCollection.pagingModel.totalRecords > 0 &&
      event.paginationUpdate
    ) {
      this.genieGroupByCollection.pagingModel.totalRecords =
        this.genieGroupByCollection?.pagingModel?.totalRecords - 1;
    }
  }
  ngOnDestroy(): void {
    sessionStorage.removeItem('activetab');
    sessionStorage.removeItem('draft');
    sessionStorage.removeItem('pending');
  }
}
