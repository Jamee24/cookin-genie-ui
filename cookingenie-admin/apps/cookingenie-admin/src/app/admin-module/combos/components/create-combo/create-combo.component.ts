import {
  Component,
  ElementRef,
  OnDestroy,
  OnInit,
  ViewChild,
  ViewChildren,
} from '@angular/core';
import { NgForm, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Guid } from 'guid-typescript';
import { ToastrService } from 'ngx-toastr';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { Media, SlideInOutAnimation, ComboService } from '@cookingenie/utility';
import * as data from '../../../../../assets/json/genie-menu-data.json';
import { BsModalService, BsModalRef } from 'ngx-bootstrap/modal';
import { result, values } from 'lodash-es';
import { Location } from '@angular/common';
import * as _ from 'lodash-es';

@Component({
  selector: 'app-create-combo',
  templateUrl: './create-combo.component.html',
  styleUrls: ['./create-combo.component.scss'],
  animations: [SlideInOutAnimation],
})
export class CreateComboComponent implements OnInit, OnDestroy {
  //public comboTypeCollection = [{ "text": "Fixed Menu", "value": 1 }, { "text": "You cannot pick additional, only pick No. of included dish", "value": 2 }, { "text": "Add on Dishes along with Included Dishes", "value": 3 }]
  @ViewChild('rangeDropdown') rangeDropdown: ElementRef;
  private minPortion: number;
  private maxPortion: number;
  public isdisabled: boolean = false;
  private tempData: any = (data as any).default;
  public hasMenusVisible = false;
  public menusCollections = [];
  public categoryCollections = [];
  public categoryCollection = [];
  public selectedData = null;
  public selection: any;
  public adddisherrorMessage = null;
  public DraftSave = true;
  public isButtonDisabled = false;
  public showlist: boolean;
  public modalRef: BsModalRef;
  public removeCategory: any;
  public fixedcollection = [];
  @ViewChild('fb') form: NgForm;
  public model = {
    comboId: Guid.EMPTY,
    genieId: null,
    portionSize: 2,
    maxPortionSize: 16,
    estimatedSaving: 0,
    description: null,
    price: null,
    name: null,
    comboDish: [],
    ComboCategory: [],
    fileModel: null,
    thumbnailFileModel: null,
    bannerId: Guid.EMPTY,
    bannerImage: null,
    thumbnailImage: null,
    thumbnailImageId: Guid.EMPTY,
    draftSave: true,
    isDraft: true,
    StatusId: 4,
    comboType: 1,
    comboPriceRangeJson: null,
  };
  public emptyGuidId = Guid.EMPTY;
  public isUpdateMode: boolean = false;
  public genieList = [];
  public portionCollection = [];
  public addPortionRangeRow = false;
  private ngUnsubscribe$ = new Subject();
  status: any;

  constructor(
    private alertService: ToastrService,
    private mediaService: Media,
    private comboService: ComboService,
    private activatedRoute: ActivatedRoute,
    private router: Router,
    private modalService: BsModalService,
    private location: Location
  ) {
    this.activatedRoute.params.subscribe((params) => {
      if (params['comboId']) {
        this.model.comboId = params['comboId'];
      }
    });
  }

  ngOnInit(): void {
    this.getGenieList();
    this.getPortionSize();
    if (this.model.comboId != Guid.EMPTY) {
      this.GetComboDetail();
    }
    this.onComboTypeChange();
  }

  removeBannerProperty() {
    this.model.bannerId = Guid.EMPTY;
    this.model.bannerImage = null;
  }
  removeBannerThumbnailProperty(): void {
    this.model.thumbnailImageId = Guid.EMPTY;
    this.model.thumbnailImage = null;
  }
  getGenieList() {
    this.comboService.getGenieListing().subscribe((collection) => {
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

  GetComboDetail() {
    this.comboService.getComboDetail(this.model.comboId).subscribe((result) => {
      this.model.bannerImage = result?.data?.bannerImage;
      this.model.description = result?.data?.description;
      this.model.estimatedSaving = result?.data?.estimatedSaving;
      this.model.genieId = result?.data?.genieId;
      this.model.name = result?.data?.name;
      this.model.portionSize = result?.data?.portionSize;
      this.model.price = result?.data?.price;
      this.model.comboId = this.model.comboId;
      this.model.bannerId = result?.data?.bannerId;
      this.model.comboType = result?.data?.comboType;
      this.model.comboPriceRangeJson = result?.data?.comboPriceRange;
      this.model.thumbnailImageId = result?.data?.thumbnailImageId;
      this.model.thumbnailImage = result?.data?.thumbnailImage;
      if (
        this.model.comboType == 2 &&
        this.model.comboPriceRangeJson.length == 0
      ) {
        let obj = {
          minPortion: null,
          maxPortion: null,
          price: null,
          isCartPortion: false,
        };
        this.model.comboPriceRangeJson.push(obj);
      }
      if (result?.data?.statusId == 4) {
        this.model.draftSave = true;
        this.model.isDraft = true;
      } else {
        this.model.draftSave = false;
        this.model.isDraft = false;
      }
      this.model.StatusId = result?.data?.statusId;
      this.isUpdateMode = true;

      this.genieChangeEvent();
      this.status = result?.data?.statusId;
    });
  }

  genieChangeEvent() {
    this.getCategoryList();
  }

  removeitem(item) {
    this.categoryCollections.forEach((category) => {
      category.comboNotExistsDish.forEach((addedDish) => {
        if (addedDish.dishId === item.dishId) {
          addedDish.isExists = false;
        }
      });
      category.comboDish.forEach((comboDishadded) => {
        if (comboDishadded.dishId === item.dishId) {
          category.comboDish = category.comboDish.filter(
            (item) => item !== comboDishadded
          );
          comboDishadded.isExists = false;
          const dishExists = category.comboNotExistsDish.find(
            (x) => x.dishId === item.dishId
          );
          if (!dishExists) {
            category.comboNotExistsDish.push(comboDishadded);
          }
        }
      });
    });
  }

  closeAsideComponent(event): void {
    this.hasMenusVisible = false;
    document.body.classList.remove('overflow-hidden');
    if (event.apiCalled) {
      if (event.data) {
        var collection = this.categoryCollections.find(
          (x) => x.comboCategoryId == event.data.comboCategoryId
        ); //
        if (!collection) {
          if (event.data.comboCategoryId == Guid.EMPTY) {
            event.data.comboCategoryId = Guid.create().toString();
          }
          if (this.categoryCollections.length > 0) {
            var maxRelativeOrder = Math.max.apply(
              Math,
              this.categoryCollections.map(function (o) {
                return o.relativeOrder;
              })
            );
            event.data.relativeOrder = maxRelativeOrder + 1;
          } else {
            event.data.relativeOrder = 1;
          }
          this.categoryCollections.push(event.data);
        } else {
          collection.comboDishes = event.data.comboDishes;
          collection.comboNotExistsDish = event.data.comboNotExistsDish;
          collection.noOfItem = event.data.noOfItem;
          collection.sequenceNo = event.data.sequenceNo;
          collection.additionalPerCost = event.data.additionalPerCost;
          collection.courseName = event.data.courseName;
        }
      }
    } else {
      if (event.data) {
        var collection = this.categoryCollections.find(
          (x) =>
            x.categoryId == event.data.categoryId &&
            x.courseName == event.data.courseName
        );
        if (collection) {
          collection.comboDishes = [];
          collection.comboDishes = event.data.comboDishes;
        }
      }
    }
    this.selectedData = null;
  }

  selectCategory(item: any): void {
    document.body.classList.add('overflow-hidden');
    this.hasMenusVisible = true;
    //item.comboDishes = [...item.comboDishes, ...item.comboNotExistsDish];
    this.selectedData = item;
  }
  selectAdd(item): void {
    var model = {
      PortionSize: this.model.portionSize,
      GenieId: this.model.genieId,
      CategoryId: item.categoryId,
      ComboId: null,
    };
    this.comboService.getCategoryDishListing(model).subscribe((result) => {
      this.selectedData = result?.data;
      document.body.classList.add('overflow-hidden');
      this.hasMenusVisible = true;
    });
  }

  processToUploadServer(data: any, isThumbnail?: boolean): void {
    this.mediaService
      .uploadImages(data)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((result) => {
        if (result) {
          if (isThumbnail) {
            this.model.thumbnailFileModel = result.data;
            this.model.thumbnailImageId = Guid.create().toString();
          } else {
            this.model.fileModel = result.data;
            this.model.bannerId = Guid.create().toString();
          }
        }
      });
  }

  decreasePortion(): void {
    let min = this.minPortion;
    if (this.model.portionSize > min) {
      this.model.portionSize = this.model.portionSize - 1;
      this.getCategoryList();
    }
  }

  increasePortion(): void {
    let max = this.maxPortion;
    if (this.model.portionSize < max) {
      this.model.portionSize = this.model.portionSize + 1;
      this.getCategoryList();
    }
  }

  getCategoryList() {
    if (this.model.genieId != null) {
      const categoryRequestModel = {
        portionSize: this.model.portionSize,
        genieId: this.model.genieId,
        comboId: this.isUpdateMode == true ? this.model.comboId : null,
      };
      this.comboService
        .getCategoryListing(categoryRequestModel)
        .subscribe((categoryCollection) => {
          categoryCollection?.data.forEach((x, index) => {
            x.relativeOrder =
              x.relativeOrder == index + 1 ? x.relativeOrder : index + 1;
          });
          if (this.isUpdateMode) {
            this.categoryCollections = categoryCollection?.data;
            this.categoryCollection = categoryCollection?.data;
          } else {
            this.categoryCollection = categoryCollection?.data;
          }
        });
    }
  }

  getPortionSize(): void {
    this.comboService
      .getPortionSizes()
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((res) => {
        if (res?.data) {
          this.minPortion = res?.data[0].value;
          this.maxPortion = res?.data[res?.data?.length - 1].value;
          // let modified = res.map(x => ({ ...x, isHidden: false }));
          this.portionCollection = res?.data;
        }
      });
  }

  private updateValueAndValidityEvent(form) {
    for (const key in form.controls) {
      form.get(key).updateValueAndValidity();
    }
  }

  private setValidatorAddressFileds(): void {
    this.form.form.get('description').setValidators([Validators.required]);
    if (this.model.comboType == 1) {
      this.form.form
        .get('price')
        .setValidators([Validators.required, Validators.min(1)]);
    }
    if (this.model.comboType == 2 || this.model.comboType == 1) {
      this.model.comboPriceRangeJson.forEach((x, index) => {
        this.form.form
          .get(`minPortion_${index}`)
          .setValidators([Validators.required]);
        this.form.form
          .get(`maxPortion_${index}`)
          .setValidators([Validators.required]);
        this.form.form
          .get(`rangePrice_${index}`)
          .setValidators([Validators.required]);
      });
    }
    this.updateValueAndValidityEvent(this.form.form);
  }

  comboEvent(form, event): void {
    let comboStatus;
    if (!event) {
      comboStatus = 1; //Approved
    } else {
      comboStatus = 4; //pending
    }
    this.model.ComboCategory = [];
    this.isButtonDisabled = true;
    this.model.draftSave = event;
    // if (!this.model.draftSave && this.model.comboType == 1) {
    //   this.setValidatorAddressFileds();
    // } else {
    //   this.form.form.get('description').clearValidators();
    //   this.form.form.get('price').clearValidators();
    //   this.updateValueAndValidityEvent(this.form.form);
    // }
    if (this.model.draftSave) {
      if (this.model.comboType == 1) {
        this.form.form.get('price').clearValidators();
        this.updateValueAndValidityEvent(this.form.form);
      }
      if (this.model.comboType == 2 || this.model.comboType == 1) {
        this.model.comboPriceRangeJson.forEach((x, index) => {
          this.form.form.get(`minPortion_${index}`).clearValidators();
          this.form.form.get(`maxPortion_${index}`).clearValidators();
          if (this.model.comboType == 2) {
            this.form.form.get(`rangePrice_${index}`).clearValidators();
          }
        });
        this.updateValueAndValidityEvent(this.form.form);
      }
      //} else {
      //  this.setValidatorAddressFileds();
    }
    this.model.comboDish = [];
    this.categoryCollections.forEach((category) => {
      if (category.comboDishes.length > 0) {
        var categoryModel = {
          categoryId: category.categoryId,
          additionalItemPerCost:
            category.additionalPerCost == null ||
              category.additionalPerCost == '' ||
              isNaN(category.additionalPerCost) == true
              ? 0
              : category.additionalPerCost,
          relativeOrder: category.relativeOrder,
          courseName: category.courseName,
          noOfItem: category.noOfItem,
          ComboDish: [],
        };
        const dishIds = [];
        category.comboDishes.forEach((dish) => {
          dishIds.push(dish.dishId);
        });
        categoryModel.ComboDish = dishIds;
        this.model.comboDish.push(categoryModel);
        this.model.ComboCategory.push(categoryModel);
      }
    });
    if (form.valid) {
      if (
        this.model.comboId == Guid.EMPTY &&
        this.model.fileModel == null &&
        comboStatus != 4
      ) {
        this.alertService.error('Please upload cover photo');
        this.isButtonDisabled = false;
        return;
      }
      if (
        this.model.comboId != Guid.EMPTY &&
        this.model.bannerId == Guid.EMPTY &&
        comboStatus != 4
      ) {
        this.alertService.error('Please upload cover photo');
        this.isButtonDisabled = false;
        return;
      }
      if (this.model.comboDish.length == 0 && !this.model.draftSave) {
        this.alertService.error('Please add atleast one dish');
        this.isButtonDisabled = false;
        return;
      }
    } else if (!form.valid) {
      this.isButtonDisabled = false;
      return;
    } else {
      if (
        this.model.comboId == Guid.EMPTY &&
        this.model.fileModel == null &&
        this.model.description == null &&
        this.model.genieId != null &&
        this.model.price != null &&
        this.model.name == null
      ) {
        this.alertService.error('Please upload cover photo');
        this.isButtonDisabled = false;
        return;
      }
      if (
        this.model.comboId == Guid.EMPTY &&
        this.model.fileModel != null &&
        this.model.description == null &&
        this.model.genieId != null &&
        this.model.price != null &&
        this.model.name == null
      ) {
        this.isButtonDisabled = false;
        return;
      }
      if (
        this.model.comboId == Guid.EMPTY &&
        this.model.fileModel != null &&
        this.model.description == null &&
        this.model.genieId != null &&
        this.model.price != null &&
        this.model.name != null
      ) {
        this.model.draftSave = true;
        this.isButtonDisabled = false;
        return;
      }
      if (
        this.model.comboDish.length == 0 &&
        this.model.description != null &&
        this.model.genieId != null &&
        this.model.price != 0 &&
        this.model.name != null &&
        this.model.draftSave != null
      ) {
        this.isButtonDisabled = false;
        this.alertService.error('Please add atleast one dish');
        /* this.isButtonDisabled = false;*/
        return;
      }
      this.isButtonDisabled = false;
    }
    var pricenotset = this.model.comboPriceRangeJson.find(
      (x) => x.price == null
    );
    if (pricenotset != null) {
      this.alertService.error('Please add price');
      this.isButtonDisabled = false;
      return;
    }
    if (this.model.price == null) {
      this.model.price = 0;
    }
    if (!event) {
      this.model.StatusId = 1; //Approved
    } else {
      this.model.StatusId = 4; //pending
    }
    if (this.model.comboType == 2 || this.model.comboType == 1) {
      this.model.comboPriceRangeJson = this.model.comboPriceRangeJson.filter(
        (x) => x.minPortion != null || x.maxPortion != null || x.price != null
      );
    }

    this.comboService.postCombo(this.model).subscribe((result) => {
      if (this.model.comboId == Guid.EMPTY) {
        this.alertService.success('Chef special created successfully');
      } else if (this.model.comboId != Guid.EMPTY) {
        this.alertService.success('Chef special updated successfully');
      }
      if (!this.model.draftSave) {
        sessionStorage.setItem('activetab', 'combo');
      } else {
        sessionStorage.setItem('draft', 'combo');
      }
      this.router.navigate(['/combo/list']);
      this.isButtonDisabled = false;
    });
  }

  ngOnDestroy(): void {
    this.ngUnsubscribe$.next(true);
    this.ngUnsubscribe$.complete();
    document.body.classList.remove('overflow-hidden');
  }
  showitemlist() {
    if (this.model.genieId) {
      const categoryRequestModel = {
        portionSize: this.model.portionSize,
        genieId: this.model.genieId,
        comboId: null,
      };
      this.comboService
        .getCategoryListing(categoryRequestModel)
        .subscribe((categoryCollection) => {
          this.categoryCollection = categoryCollection?.data;
        });
      this.showlist = !this.showlist;
    } else {
      this.alertService.error('Select Genie First.');
    }
  }
  opendeletemodal(template, deletedCategory) {
    this.removeCategory = deletedCategory;
    this.modalRef = this.modalService.show(template, {
      class: 'modal-dialog-560 modal-dialog-centered quickViewModalDialog',
    });
  }
  denydeletecategory() {
    this.modalRef.hide();
  }
  deleteCategory() {
    this.categoryCollections = this.categoryCollections.filter(
      (x) => x.comboCategoryId != this.removeCategory.comboCategoryId
    );
    this.modalRef.hide();
  }

  updateRelativeOrder(type: any, item: any, index: number): void {
    this.isdisabled = true;
    if (type == 'down') {
      this.categoryCollections[index].relativeOrder =
        this.categoryCollections[index].relativeOrder + 1;
      this.categoryCollections[index + 1].relativeOrder =
        this.categoryCollections[index + 1].relativeOrder - 1;
      this.moveIndex(this.categoryCollections, index, index + 1);
    } else {
      this.categoryCollections[index].relativeOrder =
        this.categoryCollections[index].relativeOrder - 1;
      this.categoryCollections[index - 1].relativeOrder =
        this.categoryCollections[index - 1].relativeOrder + 1;
      this.moveIndex(this.categoryCollections, index, index - 1);
    }
    this.isdisabled = false;
  }

  moveIndex(arr, fromIndex, toindex) {
    let elem = arr[fromIndex];
    arr.splice(fromIndex, 1);
    arr.splice(toindex, 0, elem);
  }

  goBack(): void {
    this.location.back();
  }

  onComboTypeChange(): void {
    let obj = {
      minPortion: null,
      maxPortion: null,
      price: null,
      isCartPortion: false,
    };
    let arr = [];
    arr.push(obj);
    this.model.comboPriceRangeJson = arr;
    this.model.portionSize = 0;
    this.model.price = null;
  }

  onPortionChange(item: any, index: number, event): void {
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

  onSelected(item: any, index: number, event): void {
    this.model.portionSize = Number(item.minPortion);
    this.model.price = item.price;
    this.model.maxPortionSize = Number(item.maxPortion);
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

  checkHiddenOption(arr: any, value: any, index?: number): boolean {
    let found = arr.some((x) => x.minPortion == value || x.maxPortion == value);
    return found;
  }

  checkHiddenInBetween(arr: any, value: any, index?: number): boolean {
    let found = arr.some((x) => value > x.minPortion && value < x.maxPortion);
    return found;
  }

  addMoreRangePrice(index: number): void {
    this.addPortionRangeRow = true;
    let obj = {
      minPortion: null,
      maxPortion: null,
      price: null,
      isCartPortion: false,
    };
    let control = _.cloneDeep(this.model.comboPriceRangeJson[index]);
    if (control.minPortion && control.maxPortion && control.price) {
      this.model.comboPriceRangeJson.push(obj);
      this.addPortionRangeRow = false;
    }
  }

  removeRangePrice(index: number): void {
    this.model.comboPriceRangeJson.splice(index, 1);
  }
}
