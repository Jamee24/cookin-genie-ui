import { takeUntil, debounceTime, distinctUntilChanged } from 'rxjs/operators';
import { Component, OnInit, OnDestroy, ViewChild, ChangeDetectorRef } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { ICuisineModel, IFilterModel } from './../../model/cuisine';
import { Subject } from 'rxjs/internal/Subject';
import { MenuService } from '../../services/menu.service';
import { Guid } from 'guid-typescript';
import Swal from 'sweetalert2';
import { DomSanitizer } from '@angular/platform-browser';
import { Media } from '@cookingenie/utility';
import { ImageUploadComponent } from '@cookingenie/ui';

@Component({
  selector: 'app-cuisines',
  templateUrl: './cuisines.component.html',
  styleUrls: ['./cuisines.component.scss'],
})
export class CuisinesComponent implements OnInit, OnDestroy {
  @ViewChild('imageUpdateComponent') imageUpdateComponent!: ImageUploadComponent;

  public ngUnsubscribe$ = new Subject();
  public model = {} as ICuisineModel;
  public filterModel = {} as IFilterModel;
  public cuisineCollection = [];
  public totalRecords = 0;
  public searchQueryChanged: Subject<string> = new Subject<string>();
  public isEdit = false;
  public hasNoDataFound = false;
  public imagePath: any = './assets/images/upload_image.png';
  public fileDemensionNotMatch = false;
  public spinnerVisible = false;
  public fileModel: any = null;
  public editId: any = null;
  public pagingDisabled: boolean = false;

  constructor(
    private menuService: MenuService,
    private alertService: ToastrService,
    private sanitizer: DomSanitizer,
    private media: Media,
    private cdr: ChangeDetectorRef,
  ) {
    this.searchQueryChanged
      .pipe(
        debounceTime(1000),
        distinctUntilChanged(),
        takeUntil(this.ngUnsubscribe$)
      )
      .subscribe((res) => {
        this.filterModel.page = 1;
        this.getCuisines();
      });
  }

  ngOnInit(): void {
    this.model.cuisineId = Guid.createEmpty().toString();
    this.filterModel.page = 1;
    this.filterModel.perPage = 10;
    this.filterModel.name = '';
    this.getCuisines();
  }

  getCuisines(): void {
    this.menuService
      .GetCusiniesList(this.filterModel)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((res) => {
        if (res?.data) {
          this.cuisineCollection = res?.data;
          this.totalRecords =
            this.cuisineCollection.length > 0
              ? this.cuisineCollection[0].totalRecord
              : 0;
          this.hasNoDataFound =
            this.cuisineCollection.length > 0 ? false : true;
        }
        this.pagingDisabled = false;
      });
  }

  searchByName(text): void {
    this.searchQueryChanged.next(text);
  }

  updateCuisine(item: any): void {
    this.editId = item.cuisineId;
    this.model.cuisineId = item.cuisineId;
    this.model.fileId =
      item.fileId == null ? Guid.EMPTY.toString() : item.fileId;
    this.model.name = item.name;
    this.model.filePath = item.filePath;
    this.fileModel = null;
    this.imagePath = item.filePath == null ? this.imagePath : item.filePath;
    this.model.actualPath =
      item.actualPath == null ? this.imagePath : item.actualPath;
  }

  onFileChange(event: any) {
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
          //if (width < 570 || height < 570) {
          //  this.fileDemensionNotMatch = true;
          //  this.alertService.error("Minimum image size should be 570 x 570");
          //  return;
          //}
          //else if (height > 570) {
          //  this.fileDemensionNotMatch = true;
          //  this.alertService.error("Maximum image height should be 570");
          //  return;
          //}
          //else
          //{
          this.spinnerVisible = true;
          let filesAmount = event.target.files.length;
          for (let i = 0; i < filesAmount; i++) {
            this.media
              .uploadImages(event.target.files[i])
              .pipe(takeUntil(this.ngUnsubscribe$))
              .subscribe((result) => {
                if (result.data != null) {
                  this.fileModel = result.data;
                  this.model.fileModel = this.fileModel;
                  this.imagePath = this.sanitizer.bypassSecurityTrustUrl(
                    window.URL.createObjectURL(file)
                  );
                  setTimeout(() => {
                    this.spinnerVisible = false;
                    this.fileDemensionNotMatch = false;
                  }, 100);
                }
              });
          }
          // }
        }, 500);
      };
    }
  }

  processToUploadServer(data: any): void {
    this.media
      .uploadImages(data)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((result) => {
        if (result.data) {
          this.fileModel = result.data;
          this.model.fileModel = this.fileModel;
          setTimeout(() => {
            if (this.imageUpdateComponent) {
              this.imageUpdateComponent.showInlineSpinner = false;
              this.imageUpdateComponent.clearFileInput();
            }
            this.fileDemensionNotMatch = false;
            this.cdr.detectChanges();
          }, 0);
        }
      });
  }

  onSubmit(): void {
    // if (this.editId == null && this.fileModel == null) {
    //   this.alertService.error("Please upload image.");
    //   return;
    // }
    const model = {
      cuisineId: this.model.cuisineId,
      name: this.model.name,
      Filemodel: this.fileModel,
      FileId: this.model.fileId,
      FilePath: this.model.actualPath,
    };
    this.menuService
      .PostCusinies(model)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((res) => {
        if (res?.data) {
          if (Guid.parse(this.model.cuisineId).isEmpty()) {
            this.alertService.success('Cuisine added successfully!');
          } else {
            this.alertService.success('Cuisine updated successfully!');
          }
          this.resetForm();
          this.getCuisines();
        }
      });
  }

  resetForm(): void {
    this.model = {} as ICuisineModel;
    this.model.cuisineId = Guid.createEmpty().toString();
    this.editId = null;
    this.fileModel = null;
    this.imagePath = './assets/images/upload_image.png';
  }

  loadPage(page: number): void {
    this.pagingDisabled = true;
    this.filterModel.page = page;
    this.getCuisines();
  }

  handleSpace(event: any) {
    if (event.target.selectionStart === 0 && event.code === 'Space') {
      event.preventDefault();
    }
  }

  ngOnDestroy(): void {
    this.ngUnsubscribe$.next(true);
    this.ngUnsubscribe$.complete();
  }
}
