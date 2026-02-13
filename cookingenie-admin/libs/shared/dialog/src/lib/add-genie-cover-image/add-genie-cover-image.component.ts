import {
  ChangeDetectorRef,
  Component,
  EventEmitter,
  Input,
  OnDestroy,
  OnInit,
  Output,
  ViewChild,
} from '@angular/core';
import { Guid } from 'guid-typescript';
import { SlickCarouselComponent } from 'ngx-slick-carousel';
import { ToastrService } from 'ngx-toastr';
import { takeUntil, Subject } from 'rxjs';
import { Media, GenieService, IGenieCoverImage } from '@cookingenie/utility';
import { NgxSpinnerService } from 'ngx-spinner';

import SwiperCore, { Virtual, Navigation } from 'swiper/core';
import { SwiperComponent, SwiperModule } from 'swiper/angular';
import { ImageUploadComponent } from '@cookingenie/ui';
import { CommonModule } from '@angular/common';
SwiperCore.use([Virtual, Navigation]);

export enum FileTypeId {
  GenieCoverImage = 20
}

@Component({
  selector: 'app-add-genie-cover-image',
  standalone: true,
  imports: [
    CommonModule,
    ImageUploadComponent
    // SwiperModule
  ],
  templateUrl: './add-genie-cover-image.component.html',
  styleUrls: ['./add-genie-cover-image.component.scss'],
})

export class AddGenieCoverImageComponent implements OnInit, OnDestroy {
  @ViewChild('ImageUplodadComponent')
  ImageUplodadComponent!: ImageUploadComponent;
  @ViewChild(SwiperComponent) componentRefer!: SwiperComponent;
  @ViewChild('swiper', { static: false }) swiper?: SwiperComponent;
  @ViewChild('slickModal') slickModal!: SlickCarouselComponent;
  @Output() emitCloseEvent = new EventEmitter();
  @Input() genieId: any;
  @Input() genieTypeId: number;
  public obj = { apiCalled: false, isClose: false };
  private ngUnsubscribe$ = new Subject<void>();
  public fileModel: any = null;
  public genieCoverImageModel = {} as IGenieCoverImage;
  public isButtonDisabled = false;
  public editId: any = null;
  public genieCoverImageList = [];
  public isNoRecordFound = false;
  public selectedSlideData: any = null;
  public spinnerVisible = false;
  public fileDemensionNotMatch = false;
  public imagePath: any;
  public currentMenuIndex = 0;
  public swiperPrevButton = true;
  public swiperNextButton = true;
  public slideConfig = {
    slidesToShow: 2,
    slidesToScroll: 1,
    dots: false,
    prevArrow:
      '<a class="slickCircularArrow slickNavPrev"><em class="icon-arrow-prev"></em></a>',
    nextArrow:
      '<a class="slickCircularArrow slickNavNext"><em class="icon-arrow-next"></em></a>',
    // asNavFor: '.slider-for',
    infinite: false,
  };
  public slideCardConfig = {
    slidesToShow: 1,
    slidesToScroll: 1,
    dots: false,
    arrows: false,
    fade: true,
    asNavFor: '.slider-nav',
  };
  public slideCateConfig = {
    slidesToShow: 1,
    variableWidth: true,
    infinite: false,
    prevArrow:
      '<a class="slickCircularArrow slickNavprev"><em class="icon-arrow-prev"></em></a>',
    nextArrow:
      '<a class="slickCircularArrow slickNavNext"><em class="icon-arrow-next"></em></a>',
  };
  public showUpdateButton = false;
  public showUploadButton = false;

  constructor(
    private mediaService: Media,
    private genieService: GenieService,
    private alertService: ToastrService,
    private ngxSpinnerService: NgxSpinnerService,
    private cdr: ChangeDetectorRef
  ) {
    this.genieCoverImageModel.genieId = this.genieId;
    this.genieCoverImageModel.fileModel = null;
  }

  ngOnInit(): void {
    this.getGenieCoverImage();
  }

  onIndexChange(event): void {
    this.currentMenuIndex = event.activeIndex;
    if (event.isBeginning) {
      this.swiperPrevButton = false;
    } else {
      this.swiperPrevButton = true;
    }
    if (event.isEnd) {
      this.swiperNextButton = false;
    } else {
      this.swiperNextButton = true;
    }

    this.currentSlide(this.genieCoverImageList[this.currentMenuIndex]);
  }

  prevSlide(): void {
    this.swiper.swiperRef.slidePrev();
  }

  nextSlide(): void {
    this.swiper.swiperRef.slideNext();
  }

  closeComponent(): void {
    this.emitCloseEvent.emit(this.obj);
  }

  getGenieCoverImage(): void {
    this.genieService.GetGenieCoverImage(this.genieId)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((result) => {
        if (result?.data) {
          //result?.data.filter(y => {
          //  var model = {
          //    "contentId": y.fileId,
          //    "contentPath": y.filePath
          //  }
          //  var finalModel = {
          //    "collection": [model]
          //  }
          //  this.mediaService.getFileUrl(finalModel).pipe(takeUntil(this.ngUnsubscribe$)).subscribe(x => {
          //    y.filePath = x?.data[0]?.renderViewPath;
          //    y.srcFilePath = x?.data[0]?.renderViewPath

          //  });
          //})
          this.genieCoverImageList = result.data;
        }
        const length = this.genieCoverImageList.length > 0 ? this.genieCoverImageList.length : 0;
        if (length == 0) {
          this.isNoRecordFound = true;
          this.showUpdateButton = false;
          this.showUploadButton = true;
        } else {
          // this.currentSlide(this.genieCoverImageList[0]);
          this.showUpdateButton = true;
          this.showUploadButton = false;
        }
        this.cdr.detectChanges();
      });
  }

  fileModelChange(event: any) {
    let reader = new FileReader();
    if (event.target.files && event.target.files.length > 0) {
      let file = event.target.files[0];
      const img = new Image();
      img.src = window.URL.createObjectURL(file);
      reader.readAsDataURL(file);
      reader.onload = (e: any) => {
        setTimeout(() => {
          let width = img.naturalWidth;
          let height = img.naturalHeight;

          window.URL.revokeObjectURL(img.src);
          if (width < 1300 || height < 250) {
            this.alertService.error('Minimum image size should be 1300 x 250');
            return;
          } else if (height > 500) {
            this.alertService.error('Maximum image height should be 500');
            return;
          } else {
            this.spinnerVisible = true;
            let filesAmount = event.target.files.length;
            for (let i = 0; i < filesAmount; i++) {
              let reader = new FileReader();
              reader.readAsDataURL(event.target.files[0]);
              reader.onload = (_event) => {
                this.imagePath = reader.result;
              };
              this.mediaService
                .uploadImages(event.target.files[i])
                .pipe(takeUntil(this.ngUnsubscribe$))
                .subscribe((result) => {
                  if (result.data != null) {
                    this.fileModel = result.data;
                    this.genieCoverImageModel.fileModel = this.fileModel;
                    setTimeout(() => {
                      this.spinnerVisible = false;
                    }, 100);
                  }
                });
            }
          }
        }, 500);
      };
    }
  }

  processToUploadServer(data: any): void {
    this.spinnerVisible = true;
    this.ngxSpinnerService.show();
    this.mediaService.uploadImages(data)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((result) => {
        if (result) {
          this.ngxSpinnerService.hide();
          this.genieCoverImageModel.fileModel = this.fileModel;
          this.fileModel = result.data;
          this.showUpdateButton = false;
          this.showUploadButton = true;
          setTimeout(() => {
            this.spinnerVisible = false;
          }, 100);
          this.cdr.detectChanges();
        }
      });
  }

  delete(fileId: any): void {
    const model = {
      CoverImageId: fileId,
    };
    this.genieService
      .DeleteGenieCoverImage(model.CoverImageId)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((result) => {
        this.alertService.success('Cover Image has been removed successfully');
        this.getGenieCoverImage();
        if (this.genieCoverImageList.length == 0) {
          this.isNoRecordFound = true;
        }
        this.obj.apiCalled = true;
      });
  }

  submit() {
    this.isButtonDisabled = true;
    this.spinnerVisible = true;
    this.ngxSpinnerService.show();
    const length = this.genieCoverImageList.length > 0 ? this.genieCoverImageList.length : 0;
    if (this.fileModel == null && length < 5) {
      this.alertService.error('Please upload cover image.');
      this.isButtonDisabled = false;
      this.spinnerVisible = false;
      this.ngxSpinnerService.hide();
      return;
    }
    if (length < 5) {
      const model = {
        Filemodel: this.fileModel,
        GenieId: this.genieId,
        FileTypeId: FileTypeId.GenieCoverImage
      };
      this.genieService.UploadGenieCoverImage(model)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((result) => {
        this.isButtonDisabled = false;
        // this.imagePath = './assets/images/upload_image.png';
        this.imagePath = '';
        if (this.ImageUplodadComponent) {
          this.ImageUplodadComponent.hasImageFound = false;
        }
        this.obj.apiCalled = true;
        this.fileModel = null;
        this.showUpdateButton = false;
        this.showUploadButton = true
        this.spinnerVisible = false;
        this.ngxSpinnerService.hide();
        this.getGenieCoverImage();
      });
    } else {
      this.spinnerVisible = false;
      this.ngxSpinnerService.hide();
      this.alertService.warning('You have already added 5 cover photos');
    }
    this.isButtonDisabled = false;
  }

  currentSlide(slide): void {
    this.selectedSlideData = slide;
  }

  goToSlide(item: any, index: number): void {
    this.swiper.swiperRef.slideNext(100);
  }

  updateCoverImage(): void {
    this.obj.apiCalled = true;
    this.closeComponent();
  }

  ngOnDestroy(): void {
    this.ngUnsubscribe$.next();
    this.ngUnsubscribe$.complete();
    document.body.classList.remove('overflow-hidden');
  }
}
