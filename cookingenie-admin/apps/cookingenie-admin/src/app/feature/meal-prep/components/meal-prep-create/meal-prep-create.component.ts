import {
  ChangeDetectorRef,
  Component,
  ElementRef,
  OnDestroy,
  OnInit,
  ViewChild,
} from '@angular/core';
import { Location } from '@angular/common';
import { Subject } from 'rxjs';
import { Guid } from 'guid-typescript';
import { ComboService } from '@cookingenie/utility';
import { NgForm } from '@angular/forms';
import { finalize, takeUntil } from 'rxjs/operators';
import { ToastrService } from 'ngx-toastr';
import { cloneDeep } from 'lodash-es';
import {
  Media,
  IMealPrep,
  IMealPrepCategoriesCollection,
  IMealPrepDayCollection,
  IMealPrepRangePortionPriceJson,
  IPortionCollection,
  MEAL_PREP_STATUS, MenuItemsService, MealPrepService, SlideInOutAnimation
} from '@cookingenie/utility';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-meal-prep-create',
  templateUrl: './meal-prep-create.component.html',
  styleUrls: ['./meal-prep-create.component.scss'],
  animations: [SlideInOutAnimation],
})
export class MealPrepCreateComponent implements OnInit, OnDestroy {
  @ViewChild('addMealPrepAsideLayout') addMealPrepAsideLayout!: ElementRef;
  public genieList = [];
  public model = {} as IMealPrep;
  public emptyGuidId = Guid.EMPTY;
  public mealPrepId = '';
  public hasMenusVisible = false;
  public hasDuplicatePortion: boolean = false;
  public duplicatePortion: any;
  public validateOnAdd: boolean = false;
  public dayNumber = 1;
  public mealPrepCategoryData: IMealPrepCategoriesCollection[] = [];
  public portionCollection: IPortionCollection[] = [];
  public addPortionRangeRow = false;
  public addPortionFixed = false;
  public daysCollection: IMealPrepDayCollection[] = [];
  public mealPrepStatus = MEAL_PREP_STATUS;
  public isLoaded = false;
  public saveButtonDisabled = false;
  private ngUnsubscribe$ = new Subject();

  constructor(
    private location: Location,
    private comboService: ComboService,
    private mealPrepService: MealPrepService,
    private alertService: ToastrService,
    private mediaService: Media,
    private router: Router,
    private activatedRoute: ActivatedRoute,
    private menuItemsService: MenuItemsService,
    private cdr: ChangeDetectorRef,
  ) {
    this.initModel();
  }

  ngOnInit(): void {
    this.mealPrepId = this.activatedRoute.snapshot.params['id'];
    this.addNewDay(true);
    this.getGenieList();
    this.getPortionSize();
    this.onMealPrepTypeChange();
    if (this.mealPrepId) {
      this.getMealById();
    } else {
      setTimeout(() => {
        this.isLoaded = true;
      }, 700);
    }
  }

  initModel(): void {
    let obj: IMealPrepRangePortionPriceJson = {
      portion: null,
      maxPortion: null,
      minPortion: null,
      price: null,
    };
    this.model.genieId = null;
    this.model.id = Guid.EMPTY;
    this.model.name = '';
    this.model.description = '';
    this.model.statusId = this.mealPrepStatus.Draft;
    this.model.mealPrepType = 1;
    this.model.fileModel = null;
    this.model.thumbnailFileModel = null;
    this.model.rangePortionPriceJson = [];
    this.model.fixedPortionPrice = [{ ...obj }];
    this.model.dayCollection = [];
  }

  getMealById(): void {
    this.mealPrepService
      .getMealPrepById(this.mealPrepId)
      .pipe(
        finalize(() => (this.isLoaded = true)),
        takeUntil(this.ngUnsubscribe$)
      )
      .subscribe({
        next: (res) => {
          if (res && res.data) {
            this.model = res.data;
            this.model.rangePortionPriceJson = [];
            this.daysCollection = res.data.dayCollection;
            if (this.model.fixedPortionPrice) {
              this.model.fixedPortionPrice.forEach(x => { x.minPortion = x.portion });
            } else {
              let obj: IMealPrepRangePortionPriceJson = {
                portion: null,
                maxPortion: null,
                minPortion: null,
                price: null,
              };
              this.model.fixedPortionPrice = [{ ...obj }];
            }
          }
        },
      });
  }

  goBack(): void {
    this.location.back();
  }

  openDishesSidebar(
    index: number,
    items: IMealPrepCategoriesCollection[]
  ): void {
    if (!this.model.genieId) {
      this.alertService.warning('Please selecte genie to add dishes.');
      return;
    }

    document.body.classList.add('overflow-hidden');
    this.hasMenusVisible = true;
    this.dayNumber = index + 1;
    const newArrayOfObj = items.map((items) => ({
      ...items,
      dishes: items.dishes.map(({ isSelected, ...rest }) => ({
        ...rest,
        isSelected: true,
      })),
    }));
    this.mealPrepCategoryData = [...newArrayOfObj];

  }

  closeAsideComponent(event): void {
    this.hasMenusVisible = false;
    document.body.classList.remove('overflow-hidden');
    if (event.apiCalled) {
    }
  }

  getPortionSize(): void {
    this.menuItemsService
      .GetPortionSizes()
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((res) => {
        if (res?.data) {
          this.portionCollection = res?.data;
        }
      });
  }

  getGenieList() {
    this.mealPrepService
      .mealPrepGenieList()
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((collection) => {
        this.genieList = collection?.data;
        this.genieList.forEach((x) => {
          if (x.imagePath == '') {
            x.imagePath = './assets/images/defaul_user.jpg';
          } else {
            x.imagePath = x.imagePath;
          }
        });
      });
  }

  convertFixedPriceModel(fixedPortionPriceJson: any): IMealPrepRangePortionPriceJson {
    const mealPrepPrices = JSON.parse(fixedPortionPriceJson);
    const mealPrepFixedPortionPrice: IMealPrepRangePortionPriceJson = {
      portion: mealPrepPrices.length > 0 ? mealPrepPrices[0].portion : 0,
      minPortion: mealPrepPrices.length > 0 ? mealPrepPrices[0].portion : 0,
      maxPortion: mealPrepPrices.length > 0 ? mealPrepPrices[0].portion : 0,
      price: mealPrepPrices.length > 0 ? mealPrepPrices[0].price : 0,
      isInvalid: false,
      isOverlap: false,
    };
    return mealPrepFixedPortionPrice;
  }

  onMealPrepTypeChange(): void {
    let obj: IMealPrepRangePortionPriceJson = {
      portion: null,
      maxPortion: null,
      minPortion: null,
      price: null,
    };
    const arr = [];
    arr.push(obj);
    this.model.fixedPortionPrice = [];
    this.model.rangePortionPriceJson = [];
    this.model.fixedPortionPrice = arr;
  }

  checkHiddenOption(arr: any, value: any, index?: number): boolean {
    let found = arr.some((x) => x.portion == value || x.maxPortion == value || x.minPortion == value);
    return found;
  }

  checkHiddenInBetween(arr: any, value: any, index?: number): boolean {
    let found = arr.some((x) => value > x.portion && value < x.maxPortion);
    return found;
  }
  checkForDuplicatePortion(currentIndex: number): void {
    const currentEntry = this.model.fixedPortionPrice[currentIndex];
    if (!currentEntry || currentEntry.minPortion == null) return;

    const isDuplicate = this.model.fixedPortionPrice.some((item, idx) =>
      item.minPortion === currentEntry.minPortion && idx !== currentIndex
    );

    this.model.fixedPortionPrice[currentIndex].isOverlap = isDuplicate;
  }


  addMoreRangePrice(index: number): void {
    this.addPortionRangeRow = true;
    let obj = {
      portion: null,
      maxPortion: null,
      minPortion: null,
      price: null,
      isInvalid: false,
      isOverlap: false,
    };
    let control = cloneDeep(this.model.rangePortionPriceJson[index]);
    if (control.portion && control.price) {
      this.model.rangePortionPriceJson.push(obj);
      this.addPortionRangeRow = false;
    }
  }
  setPortionandPrice(): void {
    this.model.fixedPortionPrice = this.model.fixedPortionPrice.filter(entry =>
      entry.price !== null && entry.price !== 0 &&
      (entry.minPortion !== null || entry.portion !== null)
    );

    this.model.fixedPortionPrice.forEach(entry => {
      if (entry.price === null) {
        entry.price = 0;
      }
    });
  }

  addMorePortionPrice(index: number): void {
    this.addPortionFixed = true;
    this.validateOnAdd = true;
    const currentEntry = this.model.fixedPortionPrice[index];
    if (currentEntry && ((currentEntry.minPortion == null && currentEntry.portion == null) || currentEntry.price == null || currentEntry.price <= 0)) {
      return;
    }
    this.checkForDuplicatePortion(index);

    if (currentEntry.isOverlap) {
      console.error('Selected portion already exists.');
      return;
    }

    let obj: IMealPrepRangePortionPriceJson = {
      portion: 0,
      maxPortion: 0,
      minPortion: 0,
      price: null,
      isInvalid: false,
      isOverlap: false,
    };

    let control = cloneDeep(this.model.fixedPortionPrice);
    if (!Array.isArray(control)) {
      control = [];
    }
    if (control[index] && (control[index].minPortion != null || control[index].portion != null || control[index] && (control[index].minPortion != 0 || control[index].portion != 0)) && control[index].price != null) {
      control.push(obj);
      this.model.fixedPortionPrice = control;
      this.validateOnAdd = false;
    }
  }

  removeRangePrice(index: number): void {
    this.model.rangePortionPriceJson.splice(index, 1);
    this.checkRangeOverlapError();
  }

  removePortionPrice(index: number): void {
    if (this.model.fixedPortionPrice && this.model.fixedPortionPrice != null) {
      this.model.fixedPortionPrice.splice(index, 1);
    }
  }

  addNewDay(flagged?: boolean): void {
    const newDay: IMealPrepDayCollection = {
      dayId: this.daysCollection.length + 1,
      categoryCollection: [],
    };
    if (flagged) {
      this.daysCollection.push(newDay);
    } else {
      const index = this.daysCollection.length - 1;
      if (this.daysCollection[index].categoryCollection.length > 0) {
        this.daysCollection.push(newDay);
      } else {
        this.alertService.warning(
          'Please select atleast one dish on day ' + (index + 1)
        );
      }
    }
  }



  onSelected(item: any, index: number, event): void {
    if (
      item.maxPortion &&
      item.minPortion &&
      Number(item.maxPortion) < Number(item.minPortion)
    ) {
      this.alertService.error('Max value should be greater than min value.');
      setTimeout(() => {
        item.maxPortion = null;
      }, 100);
    }
  }
  onPortionChange(item: any, index: number, event): void {
    item.isInvalid = false;
    if (!item.portion || !item.maxPortion) {
      return;
    } else if (
      item.maxPortion &&
      item.portion &&
      Number(item.maxPortion) <= Number(item.portion)
    ) {
      this.alertService.error('Max value should be greater than min value.');
      item.isInvalid = true;
    } else {
      this.checkRangeOverlapError();
    }
  }

  checkRangeOverlapError(): void {
    this.model.rangePortionPriceJson.map((el, index) => {
      const _elMinPortion = Number(el.portion);
      el.isOverlap = false;
      this.model.rangePortionPriceJson.forEach((item, idx) => {
        if (index !== idx) {
          const _itemMinPortion = Number(item.portion);
          const checkMinPortion =
            this.isPortionBetween(_itemMinPortion, _elMinPortion);
          if (checkMinPortion) {
            el.isOverlap = true;
          }
        }
      });
    });
  }

  isPortionBetween(
    checkPortion: number,
    minPortion: number
  ) {
    return checkPortion >= minPortion;
  }


  onSelectDishesByCategory(categories: IMealPrepCategoriesCollection[]): void {
    if (categories) {
      this.daysCollection[this.dayNumber - 1].categoryCollection = [
        ...categories,
      ];
    }
  }

  getAddedDishesCount(category: any): number {
    const totalProducts = category.reduce(
      (count, current) => count + current.dishes.length,
      0
    );
    return totalProducts ? totalProducts : 0;
  }

  processToUploadServer(data: any, isThumbnail?: boolean): void {
    this.saveButtonDisabled = true;
    this.mediaService
      .uploadImages(data)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((result) => {
        if (isThumbnail) {
          this.model.thumbnailFileModel = result.data;
        } else {
          this.model.fileModel = result.data;
        }
        this.saveButtonDisabled = false;
        this.cdr.detectChanges();
      });
  }

  checkErrorOnPriceRange(): boolean {
    let rtnvalue = false;
    if (this.model.rangePortionPriceJson) {
      this.model.rangePortionPriceJson.forEach((x) => {
        if (x.isInvalid || x.isOverlap) {
          rtnvalue = true;
        }
      });
    }
    return rtnvalue;
  }

  onSubmitMealPrepForm(form: NgForm, statusId: number): void {
    if (form.form.invalid) {
      return;
    } else {
      let checkErrorOnPriceRange = this.checkErrorOnPriceRange();
      let checkDishesExist =
        this.daysCollection[this.daysCollection.length - 1].categoryCollection
          .length > 0;
      if (!checkDishesExist) {
        this.alertService.error(
          `Please select at least one dish to Day ${this.daysCollection[this.daysCollection.length - 1].dayId}`
        );
        return;
      }
      if (checkErrorOnPriceRange) {
        this.alertService.error(
          `Please update price range either it has an error or it is overlapping with other price ranges.`
        );
        return;
      }
      if (
        this.model.fileModel == null &&
        this.model.filePath == null &&
        statusId != 1
      ) {
        this.alertService.error('Please upload a cover photo');
        return;
      }
      this.model.statusId = statusId;
      this.mapDayCollection();
      if (this.model.id !== Guid.EMPTY) {
        this.updateMealPrep();
      } else {
        this.saveMealPrep();
      }
    }
  }

  saveMealPrep(): void {
    this.setPortionandPrice();
    if (this.model.fixedPortionPrice && Array.isArray(this.model.fixedPortionPrice)) {
      this.model.fixedPortionPrice.forEach(item => {
        item.maxPortion = 0;
      });
    }
    this.mealPrepService
      .saveMealPrep(this.model)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe({
        next: (res) => {
          if (res && res.data) {
            this.alertService.success(
              `${this.model.name} meal prep created successfully.`
            );
            this.router.navigate(['/meal-prep/list']);
          }
        },
      });
  }

  updateMealPrep(): void {
    this.setPortionandPrice();
    if (this.model.fixedPortionPrice && Array.isArray(this.model.fixedPortionPrice)) {
      this.model.fixedPortionPrice.forEach(item => {
        item.maxPortion = 0;
      });
    }
    this.mealPrepService
      .updateMealPrep(this.model)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe({
        next: (res) => {
          if (res && res.data) {
            this.alertService.success(
              `${this.model.name} meal prep updated successfully.`
            );
            this.location.back();
          }
        },
      });
  }

  mapDayCollection() {
    const newArrayOfObj = this.daysCollection.map((itemA) => ({
      ...itemA,
      dayId: itemA.dayId,
      categoryCollection: itemA.categoryCollection.map(
        ({ mealPrepCategoryName, dishes, mealPrepCategoryId }) => ({
          mealPrepCategoryId,
          dishIds: dishes.map((itemC) => itemC.id),
        })
      ),
    }));
    this.model.dayCollection = newArrayOfObj ? [...newArrayOfObj] : [];
  }

  removeDay(index: number): void {
    this.daysCollection.splice(index, 1);
  }

  ngOnDestroy(): void {
    this.ngUnsubscribe$.next(true);
    this.ngUnsubscribe$.complete();
  }
}
