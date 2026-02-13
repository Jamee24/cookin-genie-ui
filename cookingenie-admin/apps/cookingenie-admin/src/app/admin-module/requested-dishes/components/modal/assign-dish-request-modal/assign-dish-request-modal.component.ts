import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import {
  FormArray,
  FormBuilder,
  FormGroup,
  Validators,
} from '@angular/forms';
import { Guid } from 'guid-typescript';
import { ToastrService } from 'ngx-toastr';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { TagManagementService, Media, MenuItemsService, ItemCategoryService } from '@cookingenie/utility';
import { IRequestDishModel } from '../../../model/request-dish-model';
import { RequestDishService } from '../../../service/request-dish.service';

@Component({
  selector: 'app-assign-dish-request-modal',
  templateUrl: './assign-dish-request-modal.component.html',
  styleUrls: ['./assign-dish-request-modal.component.scss'],
})
export class AssignDishRequestModalComponent implements OnInit {
  @Input('RequestDish') requestDish;
  @Input() menuId: any;
  @Output() emitCloseEvent = new EventEmitter();
  public obj = { apiCalled: false, isClose: false };
  public dishModel = {} as IRequestDishModel;
  public genieList: any[] = [];
  public itemCategorylist: any[] = [];
  public cusines = [];
  public tagList = [];
  public dynamicMenuForm: FormGroup;
  public fileView: any = './assets/images/placeholder-image.jpg';
  public fileModel: any = null;
  public FileUpload = false;
  public selectedGenie: string = './assets/images/defaul_user.jpg';
  public imagePath: string = './assets/images/upload_image.png';
  public submitted = false;
  public ngUnsubscribe$ = new Subject();
  public spinnerVisible = false;
  public isUpdateModel = false;
  public portionSizeList = [];
  // private portionMaxSize = 16;
  public submittedPortionPrice = false;
  public isButtonDisabled = false;

  constructor(
    private _alertService: ToastrService,
    private itemCategoryService: ItemCategoryService,
    private mediaService: Media,
    private menuItemsService: MenuItemsService,
    private tagManagementService: TagManagementService,
    private formBuilder: FormBuilder,
    private requestDishService: RequestDishService
  ) {
    this.itemCategory();
    this.getCusine();
    this.getItemTagList();
    this.genieDropDown();
  }

  genieDropDown(): void {
    this.menuItemsService.GetGenieDropdownList().subscribe((result) => {
      this.genieList = result.data;
    });
  }

  onGenieChange(event): void {
    this.selectedGenie = event.filePath;
  }

  ngOnInit(): void {
    this.setMenuItemFormValidation();
    //if (this.menuId != Guid.EMPTY) {
    //  this.getMenuItemByID();
    //  this.isUpdateModel = true;
    //} else {
    const control = this.dynamicMenuForm.get(
      'portionPriceJson'
    ) as FormArray;
    control.push(this.portionFormArray());
    //}
    this.getPortionSize();
  }

  portionFormArray() {
    return this.formBuilder.group({
      portion: [null, [Validators.required]],
      price: [null, [Validators.required, Validators.min(0.01)]],
      ingredients: [''],
    });
  }

  getPortionSize(): void {
    this.menuItemsService
      .GetPortionSizes()
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((res) => {
        if (res) {
          this.portionSizeList = res?.data;
        }
      });
  }

  get portionPriceArrayJson(): FormArray {
    return this.dynamicMenuForm.get('portionPriceJson') as FormArray;
  }

  checkHiddenOption(arr, value): boolean {
    let found = arr.some((x) => x.value.portion == value);
    return found;
  }

  addMoreProtionPrice(index: number): void {
    let control = this.portionPriceArrayJson.controls[index];
    if (control.value.portion && control.value.price) {
      this.submittedPortionPrice = false;
      let fg = this.portionFormArray();
      this.portionPriceArrayJson.push(fg);
    } else {
      this.submittedPortionPrice = true;
      // this.alertService.warning('Please select portion & price');
    }
  }

  removeProtionPrice(index: number): void {
    this.portionPriceArrayJson.removeAt(index);
  }

  onPortionChange(item, index: number, event): void {
    if (this.portionPriceArrayJson.controls.length > 1) {
      let control = this.portionPriceArrayJson.controls[index];
      if (this.hasDuplicateDesc(this.portionPriceArrayJson.controls)) {
        control.get('portion').setErrors({ alreadyExists: true });
        control.updateValueAndValidity();
      } else {
        control.setErrors(null);
        control.updateValueAndValidity();
      }
    }
  }

  hasDuplicateDesc(collection) {
    const groups = collection.reduce((acc, cur) => {
      acc[cur.value.portion] = (acc[cur.value.portion] || 0) + 1;
      return acc;
    }, {});

    return groups ? Object.values(groups).some((num:any) => num > 1) : 0;
  }

  itemCategory(): void {
    this.itemCategoryService.GetCategoryDropdownList().subscribe((result) => {
      this.itemCategorylist = result?.data;
    });
  }

  getCusine() {
    this.menuItemsService.GetCuisineDropdownList().subscribe((result) => {
      this.cusines = result?.data;
    });
  }

  getItemTagList() {
    this.tagManagementService.GetTagDrodownList().subscribe((result) => {
      this.tagList = result?.data;
    });
  }

  setMenuItemFormValidation() {
    this.dynamicMenuForm = this.formBuilder.group({
      filemodel: [null, [Validators.required]],
      id: [Guid.EMPTY],
      genieId: ['', [Validators.required]],
      cuisineId: ['', [Validators.required]],
      categoryId: [null, [Validators.required]],
      cusineName: [''],
      name: [this.requestDish.dish, [Validators.required]],
      description: ['', [Validators.required]],
      ingredients: ['', [Validators.required]],
      //price4: [0, [Validators.pattern(/^-?(0|[1-9]\d*)?$/)]],
      //price8: [0, [Validators.pattern(/^-?(0|[1-9]\d*)?$/)]],
      tagItem: [[]],
      sequenceNo: [null],
      fat: [''],
      fileId: Guid.EMPTY,
      protein: [''],
      carbs: [''],
      calories: [''],
      cookTime: [''],
      prepTime: [''],
      readyIn: [''],
      fav: [false],
      filePath: [],
      actualPath: [],
      RequestDishId: [this.requestDish.id],
      portionPriceJson: this.formBuilder.array([]),
    });
  }

  closeComponent(): void {
    this.emitCloseEvent.emit(this.obj);
  }

  getMenuItemByID() {
    this.menuItemsService
      .GetDishByDishId(this.menuId)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((res) => {
        if (res?.data) {
          this.dynamicMenuForm.patchValue(res?.data);
          const control = this.dynamicMenuForm.get(
            'portionPriceJson'
          ) as FormArray;
          if (res.portionPriceJson.length > 0) {
            res.portionPriceJson.forEach((x) => {
              control.push(
                this.formBuilder.group({
                  portion: [x.portion, [Validators.required]],
                  price: [x.price, [Validators.required, Validators.min(0.01)]],
                  ingredients: [x.ingredients],
                })
              );
            });
          }
          if (
            res.filePath.match(/\.(jpeg|jpg|gif|png|JPG|GIF|PNG|JPEG)$/) != null
          ) {
            this.fileView = res?.data?.filePath;
          } else {
            this.fileView = './assets/images/placeholder-image.jpg';
          }
        }
      });
  }

  submit() {
    this.submitted = true;
    this.isButtonDisabled = true;
    if (this.fileModel == null) {
      this._alertService.error('Please upload dish image.');
      return;
    }
    if (this.dynamicMenuForm.valid) {
      this.dynamicMenuForm.controls.filePath.setValue(
        this.dynamicMenuForm.controls.actualPath.value
      );
      this.menuItemsService
        .saveDish(this.dynamicMenuForm.value)
        .pipe(takeUntil(this.ngUnsubscribe$))
        .subscribe((result) => {
          if (result?.data) {
            let message =
              this.dynamicMenuForm.value.id != Guid.EMPTY
                ? 'Dish Updated Successfully!'
                : 'Dish Added Successfully!';
            this._alertService.success(message);
            this.obj.apiCalled = true;
            this.closeComponent();
            this.isButtonDisabled = false;
          }
        });
    }
  }

  fileModelChange(model) {
    this.mediaService
      .uploadImages(model.file)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((result) => {
        if (result?.data) {
          this.dynamicMenuForm.get('filemodel').patchValue(result?.data);
          this.fileModel = result?.data;
        }
      });
  }
}
