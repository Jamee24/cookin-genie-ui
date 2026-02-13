import {
  Component,
  EventEmitter,
  OnInit,
  Output,
  OnDestroy,
} from '@angular/core';
import { Guid } from 'guid-typescript';
import { ToastrService } from 'ngx-toastr';
import { takeUntil, Subject } from 'rxjs';
import Swal from 'sweetalert2';
import { Media, GiftsManagementService, IgiftCategory } from '@cookingenie/utility';

@Component({
  selector: 'app-gift-category-modal',
  templateUrl: './gift-category-modal.component.html',
  styleUrls: ['./gift-category-modal.component.scss'],
})
export class GiftCategoryModalComponent implements OnInit, OnDestroy {
  @Output() emitCloseEvent = new EventEmitter();
  @Output() emitTemplateEvent = new EventEmitter();
  public hasFormVisible = false;
  public emitObj = { apiCalled: false, isClose: false };
  public imagePath: any = './assets/images/upload_image.png';
  public fileDemensionNotMatch = false;
  public spinnerVisible = false;
  public fileModel: any = null;
  public editMode: boolean = false;
  public categoryList = [];
  public categoryFilterList = [];
  public giftCategoryModel = {} as IgiftCategory;
  private ngUnsubscribe$ = new Subject<void>();
  public nextRelativeOrder: any = 100;
  public isButtonDisabled = false;
  public sliceIndexLimit: boolean[] = [];

  constructor(
    private alertService: ToastrService,
    private giftsManagementService: GiftsManagementService,
    private media: Media
  ) { }

  ngOnInit(): void {
    this.list();
  }

  toggleCategory(): void {
    this.hasFormVisible = !this.hasFormVisible;
  }

  openGiftTemplateModal(item): void {
    this.emitTemplateEvent.emit(true);
    sessionStorage.setItem('giftCategoryId', item.id);
  }

  closeComponent(): void {
    this.emitCloseEvent.emit(this.emitObj);
  }

  onFileChange(event: any): void {
    let reader = new FileReader();
    if (event.target.files && event.target.files.length > 0) {
      this.fileDemensionNotMatch = false;
      let file = event.target.files[0];
      const img = new Image();
      img.src = window.URL.createObjectURL(file);
      reader.readAsDataURL(file);
      reader.onload = (e: any) => {
        setTimeout(() => {
          const width = img.naturalWidth;
          const height = img.naturalHeight;
          window.URL.revokeObjectURL(img.src);
          let isMatchWidth = width == 600;
          let isMatchHeight = height >= 350 && height <= 360;
          this.spinnerVisible = true;
          let filesAmount = event.target.files.length;
          for (let i = 0; i < filesAmount; i++) {
            let reader = new FileReader();
            reader.readAsDataURL(event.target.files[0]);
            reader.onload = (_event) => {
              this.imagePath = reader.result;
            };
            this.media
              .uploadImages(event.target.files[i])
              .pipe(takeUntil(this.ngUnsubscribe$))
              .subscribe((result) => {
                if (result.data != null) {
                  this.fileModel = result.data;
                  this.giftCategoryModel.fileModel = this.fileModel;
                  setTimeout(() => {
                    this.spinnerVisible = false;
                  }, 100);
                }
              });
          }
        }, 500);
      };
    }
  }

  list(): void {
    const model = {
      page: 1,
      perPage: 200,
    };
    this.giftsManagementService
      .getGiftCategory(model)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((result) => {
        this.categoryList = result?.data;
        // const maxNo = Math.max.apply(Math, result.data.collection.filter((g) => g.relativeOrder != 9999).map(function (o) {
        //   return o.relativeOrder;
        // }));

        const filteredRelativeOrder = result.data.collection.filter((g) => g.relativeOrder != 9999).map((o: any) => o.relativeOrder);
        const maxNo = Math.max(...filteredRelativeOrder);
        // if (maxNo === -Infinity) {
        //   this.nextRelativeOrder = 100;
        // } else
        if (maxNo === 999) {
          this.nextRelativeOrder = null;
        } else {
          this.nextRelativeOrder = maxNo + 1;
        }
        this.giftCategoryModel.relativeOrder = this.nextRelativeOrder;
        this.categoryFilterList = result?.data?.collection;
      });
  }
  submit() {
    if (!this.editMode && this.giftCategoryModel.fileModel == null) {
      this.alertService.error('Please upload image');
      return;
    }
    if (!this.editMode) {
      this.giftCategoryModel.id = Guid.EMPTY;
    }
    const categoryExists = this.categoryFilterList.filter(
      (category) =>
        category.name.toLowerCase() ===
        this.giftCategoryModel.name.toLowerCase() &&
        (this.giftCategoryModel.id == Guid.EMPTY ||
          category.id != this.giftCategoryModel.id)
    );
    if (categoryExists.length > 0) {
      this.alertService.error(
        this.giftCategoryModel.name + ' is already exists'
      );
      return;
    }
    if (
      this.giftCategoryModel.relativeOrder != null &&
      parseInt(this.giftCategoryModel.relativeOrder) > 999
    ) {
      this.alertService.error(
        'Relative order value should not be greater than 999'
      );
      this.isButtonDisabled = false;
      return true;
    }
    if (
      this.giftCategoryModel.relativeOrder != null &&
      parseInt(this.giftCategoryModel.relativeOrder) < 100
    ) {
      this.alertService.error(
        'Relative order value should be greater or equal than 100 '
      );
      this.isButtonDisabled = false;
      return true;
    }

    if (this.giftCategoryModel.relativeOrder != null) {
      var checkRelativeOrder = this.categoryFilterList.filter(
        (gift) =>
          gift.relativeOrder ===
          parseInt(this.giftCategoryModel.relativeOrder) &&
          gift.relativeOrder != null &&
          (gift.id == Guid.EMPTY || this.giftCategoryModel.id != gift.id)
      );
      if (checkRelativeOrder.length > 0) {
        this.alertService.error(
          'Relative order is duplicate with ' + checkRelativeOrder[0].name
        );
        this.isButtonDisabled = false;
        return true;
      }
    }
    this.giftsManagementService
      .insertGiftCategory(this.giftCategoryModel)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((result) => {
        this.list();

        if (!this.editMode) {
          this.nextRelativeOrder = this.giftCategoryModel.relativeOrder + 1;
          this.alertService.success('Gift category added successfully');
        } else {
          this.alertService.success('Gift category updated successfully');
        }
        this.resetForm();
        this.toggleCategory();
      });
  }

  deleteCategory(id): void {
    Swal.fire({
      allowOutsideClick: false,
      allowEscapeKey: false,
      title: 'Are you sure?',
      text: "By doing this, all the templates for this category won't be visible anymore. Do you still want to delete?",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes, Delete It',
      cancelButtonText: 'Cancel',
      confirmButtonColor: '#444F34',
      cancelButtonColor: '#AB4D21',
      reverseButtons: true,
    }).then((result) => {
      if (result.isConfirmed) {
        this.giftsManagementService
          .deleteGiftCategory(id)
          .pipe(takeUntil(this.ngUnsubscribe$))
          .subscribe((result) => {
            this.list();
            this.alertService.success('Gift category deleted successfully');
          });
      }
    });
  }

  resetForm(): void {
    this.editMode = false;
    this.fileModel = null;
    this.imagePath = './assets/images/upload_image.png';
    this.giftCategoryModel.description = null;
    this.giftCategoryModel.fileId = Guid.EMPTY;
    this.giftCategoryModel.fileModel = null;
    this.giftCategoryModel.filePath = null;
    this.giftCategoryModel.id = Guid.EMPTY;
    this.giftCategoryModel.isActive = true;
    this.giftCategoryModel.name = null;
    this.giftCategoryModel.relativeOrder = this.nextRelativeOrder;
  }

  updateCategory(cateogry): void {
    this.giftCategoryModel.id = cateogry.id;
    this.giftCategoryModel.description = cateogry.description;
    this.giftCategoryModel.fileId = cateogry.fileId;
    this.giftCategoryModel.fileModel = null;
    this.giftCategoryModel.filePath = cateogry.id;
    this.giftCategoryModel.isActive = cateogry.isActive;
    this.giftCategoryModel.name = cateogry.name;
    this.giftCategoryModel.relativeOrder = cateogry.relativeOrder;
    this.editMode = true;
    this.imagePath = cateogry.filePath;
    this.toggleCategory();
  }

  showMoreDescription(index): void {
    this.sliceIndexLimit[index] = !this.sliceIndexLimit[index];
  }

  // ON DESTROY UNSUBSCRIBE THE SUBSCRIPTION
  ngOnDestroy(): void {
    this.ngUnsubscribe$.next();
    this.ngUnsubscribe$.complete();
  }
}
