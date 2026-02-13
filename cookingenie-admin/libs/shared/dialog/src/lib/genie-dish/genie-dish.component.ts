import { Component, EventEmitter, Input, OnInit, Output, ViewChild, ElementRef, Renderer2, OnDestroy } from '@angular/core';
import { Guid } from 'guid-typescript';
import { ToastrService } from 'ngx-toastr';
import { Subject, takeUntil } from 'rxjs';
import { FormsModule, ReactiveFormsModule, FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
// import * as _ from 'lodash-es';
import { ComboService, NumericDirective } from '@cookingenie/utility';
import Swal from 'sweetalert2';
import { NgxSpinnerService } from 'ngx-spinner';
import { IMenus, ItemCategoryService, Media, TagManagementService } from '@cookingenie/utility';
import { Observable, Observer, of } from 'rxjs';
import {
  catchError,
  map,
  switchMap,
  tap,
} from 'rxjs/operators';
import { ImageUploadComponent } from '@cookingenie/ui';
import { NgSelectComponent, NgSelectModule } from '@ng-select/ng-select';
import { MealPrepService, GenieService, MenuItemsService } from '@cookingenie/utility';
import { CommonModule } from '@angular/common';
import { TypeaheadModule } from 'ngx-bootstrap/typeahead';

@Component({
  selector: 'app-genie-dish',
  standalone: true,
  imports: [CommonModule, NumericDirective, FormsModule, ReactiveFormsModule, ImageUploadComponent, TypeaheadModule, NgSelectModule],
  templateUrl: './genie-dish.component.html',
  styleUrls: ['./genie-dish.component.scss'],
})
export class GenieDishComponent implements OnInit, OnDestroy {
  @ViewChild('inputName') inputName!: ElementRef;
  @ViewChild('inputCuisine') inputCuisine!: ElementRef;
  @ViewChild('inputCategory') inputCategory!: ElementRef;
  @ViewChild('inputPrepTime') inputPrepTime!: ElementRef;
  @ViewChild('inputMinPrepTime') inputMinPrepTime!: ElementRef;
  @ViewChild('ingredientsChips') ingredientsChips!: ElementRef;
  @ViewChild('inputTag') inputTag!: NgSelectComponent;

  @ViewChild('imageUpdateComponent') imageUpdateComponent!: ImageUploadComponent;
  @ViewChild('IngredientsElem') IngredientsElem!: ElementRef;
  @Output() emitCloseEvent = new EventEmitter();
  @Input() menuId: any;
  @Input() genieId: any;
  @Input() HasViewOnlyMode = false;
  @Input() manageGenieTabId: any;
  public obj = { apiCalled: false, isClose: false, hasEdit: false };
  public fileView: any;
  public isFileUploaded = true;
  public ngUnsubscribe$ = new Subject();
  public fileId: any = null;
  public isUpdateModel = false;
  dynamicMenuForm!: FormGroup;
  submitted = false;
  cusines = [];
  itemCategorylist: any[] = [];
  fileModel: any = null;
  tagList = [];
  public isButtonDisabled = false;
  public portionSizeList = [];
  public isSelected = false;
  public submittedPortionPrice = false;
  public isOnlyCombo = false;
  public isOnlyAlaCart = false;
  public isOnlyMealPrep = false;
  public CheckedAlaCart = false;
  public CheckedCombo = false;
  public CheckedMealPrep = false;
  public dishData: any = null;
  dishId: any;
  ComboName: any;
  DishInCombo = true;
  listName = [];
  combolist: any;
  // MealPrepName: any;
  // mealPrepListName = [];
  // mealPrepList: any;
  public ingredientsCollection = [];
  public menus$: Observable<IMenus[]>;
  public menusInput$ = new Subject<string>();
  // public dishesLoading = false;
  public minPrepTime = '';
  public maxPrepTime: any;
  category: any;

  constructor(
    private formBuilder: FormBuilder,
    private mediaService: Media,
    private alertService: ToastrService,
    private itemCategoryService: ItemCategoryService,
    private menuItemsService: MenuItemsService,
    private tagManagementService: TagManagementService,
    private comboService: ComboService,
    private ngxSpinnerService: NgxSpinnerService,
    private renderer: Renderer2,
    private mealPrepService: MealPrepService,
    private genieService: GenieService
  ) {
    // this.menus$ = concat(
    //   of([]), // default items
    //   this.menusInput$.pipe(
    //     filter(res => {
    //       return res !== null && res.length >= 2
    //     }),
    //     distinctUntilChanged(),
    //     debounceTime(900),
    //     tap(() => this.dishesLoading = true),
    //     switchMap(term => {
    //       return this.menuItemsService.getSpoonacularDishByName(term, 5).pipe(
    //         catchError(() => of([])), // empty list on error
    //         tap(() => this.dishesLoading = false)
    //       )
    //     })
    //   )
    // );

    this.menus$ = new Observable((observer: Observer<string | undefined>) => {
      observer.next(this.f['name'].value);
    }).pipe(
      switchMap((query: string) => {
        if (query) {
          if (!this.isUpdateModel) {
            // this.dishesLoading = false;
            return of([]);
          }
        }
        return of([]);
      })
    );
  }

  ngOnInit(): void {
    this.initForm();
    this.getCusine();
    this.getItemCategory();
    this.getItemTagList();
    if (this.menuId != Guid.EMPTY) {
      this.getMenuItemByID();
      this.isUpdateModel = true;
    } else {
      const control = this.dynamicMenuForm.get(
        'portionPriceJson'
      ) as FormArray;
      control.push(this.portionFormArray());
    }
    this.getPortionSize();

    // this.f['name'].valueChanges.pipe(
    //   debounceTime(600),
    //   distinctUntilChanged(),
    //   takeUntil(this.ngUnsubscribe$)).subscribe(res => {
    //     this.dynamicMenuForm.patchValue({
    //       cuisineId: '',
    //       categoryId: '',
    //       tagItem: [],
    //     });
    //     this.ingredientsCollection = [];
    //   });

    // this.f['name'].valueChanges
    //   .pipe(takeUntil(this.ngUnsubscribe$))
    //   .subscribe((res) => {
    //     if (!this.isUpdateModel) {
    //       this.dishesLoading = true;
    //     }
    //   });
  }

  get f() {
    return this.dynamicMenuForm.controls;
  }

  initForm() {
    this.dynamicMenuForm = this.formBuilder.group({
      filemodel: [],
      id: [this.menuId],
      genieId: [this.genieId],
      cuisineId: ['', [Validators.required]],
      categoryId: [null, [Validators.required]],
      cusineName: [''],
      name: [null, [Validators.required]],
      description: ['', [Validators.required]],
      ingredients: [''],
      ingredientName: [''],
      tagItem: [[]],
      sequenceNo: [null],
      fat: [''],
      fileId: Guid.EMPTY,
      protein: [''],
      carbs: [''],
      calories: [''],
      minPortionPrice: [null],
      minPortionPriceDisplay: [null, [Validators.required]],
      prepTime: ['', [Validators.min(1)]],
      readyIn: [''],
      fav: [false],
      filePath: [null],
      actualPath: [],
      portionPriceJson: this.formBuilder.array([]),
      isAlaCart: [true],
      isCombo: [true],
      minPrepTime: ['', [Validators.min(1)]],
      isMealPrep: [false],
    });
  }

  trackByFn(item: IMenus) {
    return item.id;
  }

  getSpoonacularDishes(term: string): any {
    return of([]);
  }

  onDishSelect(event): void {

}
  // getSpoonacularRecipe(id: number): void {
  //   this.menuItemsService
  //     .getSpoonacularRecipeById(id)
  //     .pipe(takeUntil(this.ngUnsubscribe$))
  //     .subscribe((res) => {
  //       if (res?.data) {
  //         this.dishesLoading = false;
  //         const description = res?.data?.description
  //           ? res?.data?.description.replace(/<[^>]+>/gm, '')
  //           : '';
  //         this.dynamicMenuForm.patchValue({
  //           cuisineId:
  //             res?.data?.cuisineTypes.length > 0
  //               ? res?.data?.cuisineTypes[0].id
  //               : '',
  //           categoryId:
  //             res?.data?.categoryTypes.length > 0
  //               ? res.data?.categoryTypes[0].id
  //               : '',
  //           tagItem:
  //             res?.data?.tags?.length > 0
  //               ? [...res?.data?.tags.slice(0, 3).map((x, i) => x.id)]
  //               : [],
  //           // prepTime: res.cookTime,
  //           // minPortionPrice: res.price,
  //           // description: description,
  //         });
  //         if (this.f['name'].value) {
  //           this.renderer.addClass(this.inputName.nativeElement, 'highlighted');
  //         }
  //         if (this.f['cuisineId'].value) {
  //           this.renderer.addClass(
  //             this.inputCuisine.nativeElement,
  //             'highlighted'
  //           );
  //         }
  //         if (this.f['categoryId'].value) {
  //           this.renderer.addClass(
  //             this.inputCategory.nativeElement,
  //             'highlighted'
  //           );
  //         }
  //         if (this.f['tagItem'].value && this.f['tagItem'].value?.length > 0) {
  //           this.renderer.addClass(this.inputTag.element, 'highlighted');
  //         }
  //         if (res?.data?.categoryTypes.length > 0) {
  //           this.categoryChange(true);
  //         }
  //         if (
  //           res?.data?.ingredients != null &&
  //           res?.data?.ingredients.length > 0
  //         ) {
  //           this.ingredientsCollection = res?.data?.ingredients.map(
  //             (x) => x.name
  //           );
  //           setTimeout(() => {
  //             this.renderer.addClass(
  //               this.ingredientsChips.nativeElement,
  //               'highlighted'
  //             );
  //           }, 500);
  //         }

  //         this.alertService.success('Please review highlighted fields.');
  //       }
  //     });
  // }

  private clearValidator(form) {
    for (const control in form.controls) {
      const form1 = form.get(control);
      for (const key in form1.controls) {
        form1.get(key).clearValidators();
        form1.get(key).updateValueAndValidity();
      }
    }
    this.dynamicMenuForm.get('minPortionPriceDisplay').clearValidators();
    this.dynamicMenuForm.get('minPortionPriceDisplay').updateValueAndValidity();
  }

  private setValidator(form) {
    for (const control in form.controls) {
      const form1 = form.get(control);
      for (const key in form1.controls) {
        form1.get('portion').setValidators([Validators.required]);
        form1
          .get('price')
          .setValidators([Validators.required, Validators.min(0.01)]);
        form1.get(key).updateValueAndValidity();
      }
    }
    this.dynamicMenuForm.get('minPortionPriceDisplay').setValidators([Validators.required, Validators.min(0.01)]);
    this.dynamicMenuForm.get('minPortionPriceDisplay').updateValueAndValidity();
  }

  setPortionPriceJsonValue(form, isAlaCartChecked) {
    let isEmpty = false;
    for (const key in form.controls) {
      const form1 = form.get(key);
      for (const key1 in form1.controls) {
        if (form1.get('portion').value == null) {
          isEmpty = true;
        } else {
          if (form1.get('price').value == null && isAlaCartChecked) {
            this.alertService.error('Please enter price for selected portion');
            this.isButtonDisabled = false;
            return;
          }
          else if (form1.get('price').value == null && !isAlaCartChecked) {
            form1.get('price').setValue(0);
          }
        }
      }
      if (isEmpty) {
        form.removeAt(key);
      }
    }
    if (form.controls.length == 0) {
      (<FormArray>form).clear();
    }
  }

  public onMenuTypeAlaChanged(value: boolean) {
    if (this.dynamicMenuForm.controls.isAlaCart.value == false && this.dishId) {
      this.menuItemsService.CheckDishInUpcomingOrder(this.dishId)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((res) => {
        if(res?.data){
          this.alertService.error("You cannot update the dish type as it is included in upcoming order.");
          this.dynamicMenuForm.controls.isAlaCart.setValue(true);
          this.isOnlyAlaCart = this.dynamicMenuForm.controls.isAlaCart.value;
          this.setValidator(this.portionPriceArrayJson);
          const control = this.dynamicMenuForm.get(
            'portionPriceJson'
          ) as FormArray;
          control.controls.forEach((x) => {
            x.get('portion').enable();
            x.get('price').enable();
            x.get('ingredients').enable();
          });
          this.dynamicMenuForm.get('minPortionPriceDisplay')?.enable();
        }
      });
    }
    this.isOnlyAlaCart = this.dynamicMenuForm.controls.isAlaCart.value
      ? true
      : false;
    if (this.dynamicMenuForm.controls.isAlaCart.value) {
      this.setValidator(this.portionPriceArrayJson);
      const control = this.dynamicMenuForm.get(
        'portionPriceJson'
      ) as FormArray;
      control.controls.forEach((x) => {
        x.get('portion').enable();
        x.get('price').enable();
        x.get('ingredients').enable();
      });
      this.dynamicMenuForm.get('minPortionPriceDisplay')?.enable();
    }
    if (
      !this.dynamicMenuForm.controls.isAlaCart.value &&
      (this.dynamicMenuForm.controls.isCombo.value || this.dynamicMenuForm.controls.isMealPrep.value)
    ) {
      this.clearValidator(this.portionPriceArrayJson);
      if (this.dynamicMenuForm.get('isAlaCart').value == false) {
        const control = this.dynamicMenuForm.get(
          'portionPriceJson'
        ) as FormArray;
        control.controls.forEach((x) => {
          x.get('portion').disable();
          x.get('price').disable();
          x.get('ingredients').disable();
        });
        this.dynamicMenuForm.get('minPortionPriceDisplay')?.disable();
      }
    }
    if (
      !this.dynamicMenuForm.controls.isAlaCart.value &&
      !this.dynamicMenuForm.controls.isCombo.value
    ) {
      this.clearValidator(this.portionPriceArrayJson);
      if (this.dynamicMenuForm.get('isAlaCart').value == false) {
        const control = this.dynamicMenuForm.get(
          'portionPriceJson'
        ) as FormArray;
        control.controls.forEach((x) => {
          x.get('portion').disable();
          x.get('price').disable();
          x.get('ingredients').disable();
        });
        this.dynamicMenuForm.get('minPortionPriceDisplay')?.disable();
      }
    }
    this.DishInCombo = true;
    this.CheckedAlaCart = value;
  }

  public onMenuTypeComboChanged(value: boolean) {
    this.isOnlyCombo = this.dynamicMenuForm.controls.isCombo.value
      ? true
      : false;
    if (
      !this.dynamicMenuForm.controls.isAlaCart.value &&
      this.dynamicMenuForm.controls.isCombo.value
    ) {
      this.clearValidator(this.portionPriceArrayJson);
      if (this.dynamicMenuForm.get('isAlaCart').value == false) {
        const control = this.dynamicMenuForm.get(
          'portionPriceJson'
        ) as FormArray;
        control.controls.forEach((x) => {
          x.get('portion').disable();
          x.get('price').disable();
          x.get('ingredients').disable();
        });
        this.dynamicMenuForm.get('minPortionPriceDisplay')?.disable();
      }
    }
    if (
      this.dynamicMenuForm.controls.isCombo.value &&
      !this.dynamicMenuForm.controls.isAlaCart.value
    ) {
      this.clearValidator(this.portionPriceArrayJson);
    }
    this.CheckedCombo = value;
    this.listName = [];
    if (this.dynamicMenuForm.controls.isCombo.value == false && this.dishId) {
      this.comboService.getDishOfCombos(this.dishId).subscribe((res) => {
        this.ComboName = res?.data;
        this.ComboName.forEach((item: any) => {
          this.listName.push(item.comboName);
          this.combolist = this.listName.toString();
        });
        if (this.combolist?.length > 0) {
          this.isButtonDisabled = true;
          Swal.fire({
            allowOutsideClick: false,
            allowEscapeKey: false,
            icon: 'error',
            title: 'Oops...',
            text:
              'This Dish belongs to the Combos' +
              ' -> ' +
              this.combolist +
              ',' +
              '  ' +
              'first remove this dish from these combo... ',
          }).then((result) => {
            if (result.value) {
              this.dynamicMenuForm.controls.isCombo.setValue(result.value);
              this.isOnlyCombo = this.dynamicMenuForm.controls.isCombo.value;
              this.isButtonDisabled = false;
            }
          });
        }
      });
    }
  }

  public onMenuTypeMealPrepChanged(value: boolean) {
    this.ngxSpinnerService.show();
    this.isOnlyMealPrep = this.dynamicMenuForm.controls.isMealPrep.value
      ? true
      : false;
    if (
      !this.dynamicMenuForm.controls.isAlaCart.value &&
      this.dynamicMenuForm.controls.isMealPrep.value
    ) {
      this.clearValidator(this.portionPriceArrayJson);
      if (this.dynamicMenuForm.get('isAlaCart').value == false) {
        const control = this.dynamicMenuForm.get(
          'portionPriceJson'
        ) as FormArray;
        control.controls.forEach((x) => {
          x.get('portion').disable();
          x.get('price').disable();
          x.get('ingredients').disable();
        });
        this.dynamicMenuForm.get('minPortionPriceDisplay')?.disable();
      }
    }
    if (
      this.dynamicMenuForm.controls.isMealPrep.value &&
      !this.dynamicMenuForm.controls.isAlaCart.value
    ) {
      this.clearValidator(this.portionPriceArrayJson);
    }
    this.CheckedMealPrep = value;
    const mealPrepListName = [];
    let mealPrepList = '';
    if (
      this.dynamicMenuForm.controls.isMealPrep.value == false &&
      this.dishId
    ) {
      this.mealPrepService.getDishInMealPreps(this.dishId).subscribe((res) => {
        const MealPrepName = res?.data;
        MealPrepName.forEach((item: any) => {
          mealPrepListName.push(item.mealPrepName);
          mealPrepList = mealPrepListName.toString();
        });
        this.ngxSpinnerService.hide();
        if (mealPrepList?.length > 0) {
          this.isButtonDisabled = true;
          Swal.fire({
            allowOutsideClick: false,
            allowEscapeKey: false,
            icon: 'error',
            title: 'Oops...',
            // text: 'This Dish belongs to the Meal Prep' + ' -> ' + this.mealPrepList + ',' + '  ' + 'first remove this dish from these meal prep... ',
            html: `
            <strong>${this.f['name'].value}</strong> belongs to the <strong>${mealPrepList}</strong> Meal Prep, Please remove this dish from the meal prep first.`,
          }).then((result) => {
            if (result.value) {
              this.dynamicMenuForm.controls.isMealPrep.setValue(result.value);
              this.isOnlyMealPrep =
                this.dynamicMenuForm.controls.isMealPrep.value;
              this.isButtonDisabled = false;
            }
          });
        }
      });
    } else {
      this.ngxSpinnerService.hide();
    }
    this.ngxSpinnerService.hide();
  }

  portionFormArray() {
    return this.formBuilder.group({
      portion: [null, [Validators.required]],
      price: [null, [Validators.required, Validators.min(0.01)]],
      ingredients: [''],
    });
  }

  get portionPriceArrayJson(): FormArray {
    return this.dynamicMenuForm.get('portionPriceJson') as FormArray;
  }

  checkHiddenOption(arr, value): boolean {
    const found = arr.some((x) => x.value.portion == value);
    return found;
  }

  addMoreProtionPrice(index: number): void {
    const control = this.portionPriceArrayJson.controls[index];
    if (control.value.portion && control.value.price) {
      this.submittedPortionPrice = false;
      let fg = this.portionFormArray();
      if (
        !this.dynamicMenuForm.controls.isAlaCart.value &&
        (this.dynamicMenuForm.controls.isCombo.value ||
          this.dynamicMenuForm.controls.isMealPrep.value)
      ) {
        fg.get('price').clearValidators();
        fg.get('portion').clearValidators();
      }
      this.portionPriceArrayJson.push(fg);
    } else {
      this.submittedPortionPrice = true;
    }
  }

  removeProtionPrice(index: number): void {
    this.portionPriceArrayJson.removeAt(index);
  }

  onPortionChange(item, index: number, event): void {
    if (this.portionPriceArrayJson.controls.length > 1) {
      const control = this.portionPriceArrayJson.controls[index];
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
    return Object.values(groups).some((num: any) => num > 1);
  }

  getPortionSize(): void {
    this.menuItemsService
      .GetPortionSizes()
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((res) => {
        if (res?.data) {
          this.portionSizeList = res?.data;
        }
      });
  }
  categoryChange(flag?: boolean) {
    const selectedCategory = this.itemCategorylist.find(
      (x) => x.value == this.dynamicMenuForm.get('categoryId').value
    );
    this.minPrepTime = selectedCategory.textValue;
    if (flag) {
      if (this.f['prepTime'].value) {
        this.renderer.addClass(this.inputPrepTime.nativeElement, 'highlighted');
      }
      if (this.f['minPrepTime'].value) {
        this.renderer.addClass(
          this.inputMinPrepTime.nativeElement,
          'highlighted'
        );
      }
    }
  }
  getMenuItemByID() {
    this.menuItemsService
      .GetDishByDishId(this.menuId)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((res) => {
        this.dishData = res?.data;
        this.dishId = res?.data?.id;
        if (res?.data) {
          this.category = this.itemCategorylist.find(
            (x) => x.value == res?.data?.categoryId
          );
          this.minPrepTime = this.category ? this.category.textValue : '';
          this.category = this.itemCategorylist.find(
            (x) => x.value == res.categoryId
          );

          this.dynamicMenuForm.patchValue(res?.data);
          if (
            res?.data?.ingredients != null &&
            res?.data?.ingredients.length > 1
          ) {
            this.ingredientsCollection = JSON.parse(res?.data?.ingredients);
          }
          this.isOnlyAlaCart = this.dynamicMenuForm.controls.isAlaCart.value
            ? true
            : false;
          this.isOnlyCombo = this.dynamicMenuForm.controls.isCombo.value
            ? true
            : false;
          this.isOnlyMealPrep = this.dynamicMenuForm.controls.isMealPrep.value
            ? true
            : false;
          const control = this.dynamicMenuForm.get(
            'portionPriceJson'
          ) as FormArray;
          if (
            this.dynamicMenuForm.controls.isCombo.value &&
            !this.dynamicMenuForm.controls.isAlaCart.value
          ) {
            this.isOnlyAlaCart = false;
            this.isOnlyCombo = true;
          }
          if (
            this.dynamicMenuForm.controls.isMealPrep.value &&
            !this.dynamicMenuForm.controls.isAlaCart.value
          ) {
            this.isOnlyAlaCart = false;
            this.isOnlyMealPrep = true;
          }
          if (res?.data?.minPortionPrice == 0) {
            this.dynamicMenuForm.get('minPortionPriceDisplay').patchValue(null);
          }
          if (Array.isArray(res?.data?.portionPriceJson) && res?.data?.portionPriceJson.length > 0) {
            res?.data?.portionPriceJson.forEach((x) => {
              control.push(
                this.formBuilder.group({
                  portion: [x.portion, [Validators.required]],
                  price: [
                    x.price == 0 || x.price == null ? null : x.price.toFixed(2),
                    [Validators.required, Validators.min(0.01)],
                  ],
                  ingredients: [x.ingredients],
                })
              );
            });
          } else {
            control.push(
              this.formBuilder.group({
                portion: [null],
                price: [null],
                ingredients: [''],
              })
            );
          }
          if (
            res?.data?.filePath.match(
              /\.(jpeg|jpg|gif|png|JPG|GIF|PNG|JPEG)$/
            ) != null
          ) {
            this.fileView = res?.data?.filePath;
          }
          if (this.dynamicMenuForm.get('prepTime').value == null) {
            this.categoryChange();
          }
        }

        if (this.HasViewOnlyMode) {
          this.dynamicMenuForm.disable();
        }
      });
  }

  getItemTagList() {
    this.tagManagementService
      .GetTagDrodownList()
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((result) => {
        this.tagList = result?.data;
      });
  }

  getCusine() {
    this.menuItemsService
      .GetCuisineDropdownList()
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((result) => {
        this.cusines = result?.data;
      });
  }

  getItemCategory(): void {
    this.itemCategoryService
      .GetCategoryDropdownList()
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((result) => {
        this.itemCategorylist = result?.data;
      });
  }

  processToUploadServer(data: any): void {
    this.ngxSpinnerService.show();
    this.mediaService
      .uploadImages(data)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((result) => {
        if (result?.data) {
          this.ngxSpinnerService.hide();
          this.dynamicMenuForm.get('filemodel').patchValue(result?.data);
          this.fileModel = result?.data;
        }
      });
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

  closeComponent(): void {
    this.emitCloseEvent.emit(this.obj);
  }
  removeImage() {
    this.dynamicMenuForm.get('fileId').patchValue(Guid.EMPTY);
  }

  onsubmit(): void {
    this.isButtonDisabled = true;
    this.submitted = true;
    this.clearIngredientNameValidator();
    this.dynamicMenuForm.patchValue({
      ingredients: this.ingredientsCollection.length > 0 ? JSON.stringify(this.ingredientsCollection) : '',
    });
    if (this.dynamicMenuForm.valid) {
      if (
        !this.dynamicMenuForm.controls.isAlaCart.value &&
        !this.dynamicMenuForm.controls.isCombo.value &&
        !this.dynamicMenuForm.controls.isMealPrep.value
      ) {
        this.alertService.error(
          "Please select either from 'A La carte Menu' or 'Is this a Chef Special Dish' or 'Is this a Meal Prep Dish' "
        );
        this.isButtonDisabled = false;
        return;
      }
      this.dynamicMenuForm.controls.filePath.setValue(
        this.dynamicMenuForm.controls.actualPath.value
      );
      this.setPortionPriceJsonValue(this.portionPriceArrayJson, this.dynamicMenuForm.controls.isAlaCart.value);

      let minPortionPrice = 0;
      if (this.dynamicMenuForm.controls.minPortionPriceDisplay.value != 0) {
        minPortionPrice = this.dynamicMenuForm.controls.minPortionPriceDisplay.value;
      }
      this.dynamicMenuForm.patchValue({
        minPortionPrice: minPortionPrice
      });
      this.setPortionPriceJsonValue(this.portionPriceArrayJson, this.dynamicMenuForm.controls.isAlaCart.value);
      if (!this.f['ingredients'].value) {
        this.alertService.error('You must add dish ingredients');
        this.f['ingredientName'].setValidators([Validators.required]);
        this.f['ingredientName'].updateValueAndValidity();
        this.IngredientsElem.nativeElement.focus();
        this.isButtonDisabled = false;
        return;
      }
      this.menuItemsService.saveDish(this.dynamicMenuForm.getRawValue())
        .pipe(takeUntil(this.ngUnsubscribe$))
        .subscribe((result) => {
          if (result?.data != Guid.EMPTY) {
            const message =
              this.dynamicMenuForm.value.id != Guid.EMPTY
                ? 'Dish Updated Successfully!'
                : 'Dish Added Successfully!';
            this.alertService.success(message);
            const model = {
              apicalled: true,
            };
            this.genieService.updateAllowButtonStatusSubject.next(model);
            this.obj.apiCalled = true;
            this.obj.hasEdit = this.dynamicMenuForm.value.id != Guid.EMPTY ? true : false;
            this.closeComponent();
            this.isButtonDisabled = false;
          } else {
            this.alertService.warning(
              'Name entered is already associated with existing Dish'
            );
            this.isButtonDisabled = false;
          }
        });
    } else {
      this.isButtonDisabled = false;
    }
  }

  addIngredient(): void {
    const value = this.f['ingredientName'].value;
    this.ingredientsCollection.push(value);
    this.clearIngredientNameValidator();
  }

  clearIngredientNameValidator(): void {
    this.f['ingredientName'].setValue('');
    this.f['ingredientName'].clearValidators();
    this.f['ingredientName'].updateValueAndValidity();
  }

  removeIngredient(index: number): void {
    this.ingredientsCollection.splice(index, 1);
  }

  findCuisine(id: any): any {
    return this.cusines.find((x) => x.value == id)?.text;
  }

  enableEditMode(): void {
    this.HasViewOnlyMode = false;
    this.dynamicMenuForm.enable();
    if (this.dynamicMenuForm.get('isAlaCart').value == false) {
      const control = this.dynamicMenuForm.get(
        'portionPriceJson'
      ) as FormArray;
      control.controls.forEach((x) => {
        x.get('portion').disable();
        x.get('price').disable();
        x.get('ingredients').disable();
      });
      this.dynamicMenuForm.get('minPortionPriceDisplay')?.disable();
    }
    document.getElementsByClassName('asideLayoutWrap')[0].scrollTo({
      top: 0,
      left: 0,
      behavior: 'smooth',
    });
  }

  handleInput(event: any) {
    if (event.which === 32 && !this.f['ingredientName'].value.length)
      event.preventDefault();
  }

  resetForm(): void {
    this.minPrepTime = null;
    this.dynamicMenuForm.reset();
    this.ingredientsCollection = [];
    this.fileView = '';
    this.renderer.removeClass(this.inputName.nativeElement, 'highlighted');
    this.renderer.removeClass(this.inputCuisine.nativeElement, 'highlighted');
    this.renderer.removeClass(this.inputCategory.nativeElement, 'highlighted');
    this.renderer.removeClass(this.inputPrepTime.nativeElement, 'highlighted');
    this.renderer.removeClass(
      this.ingredientsChips.nativeElement,
      'highlighted'
    );
    this.renderer.removeClass(
      this.inputMinPrepTime.nativeElement,
      'highlighted'
    );
    this.renderer.removeClass(this.inputTag.element, 'highlighted');
    if (this.imageUpdateComponent) {
      this.imageUpdateComponent.imagePath =
        './assets/images/placeholder-image.jpg';
      this.imageUpdateComponent.hasImageFound = false;
      this.imageUpdateComponent.fileInput.nativeElement.value = '';
    }
  }

  ngOnDestroy(): void {
    this.ngUnsubscribe$.next(true);
    this.ngUnsubscribe$.complete();
    document.body.classList.remove('overflow-hidden');
  }
}
