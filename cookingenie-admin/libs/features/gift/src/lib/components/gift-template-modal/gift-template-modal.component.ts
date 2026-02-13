import {
  Component,
  EventEmitter,
  OnInit,
  Output,
  ViewChild,
  OnDestroy,
} from '@angular/core';
import { Guid } from 'guid-typescript';
import { ToastrService } from 'ngx-toastr';
import { DatePipe } from '@angular/common';
import { SlickCarouselComponent } from 'ngx-slick-carousel';
import { Subject, takeUntil } from 'rxjs';
import SwiperCore, { Virtual, Navigation } from 'swiper/core';
import { SwiperComponent } from 'swiper/angular';
SwiperCore.use([Virtual, Navigation]);
import { Media, GiftsManagementService, IgiftCertificate, IGiftCertificateValidity, GiftTypes } from '@cookingenie/utility';

@Component({
  selector: 'app-gift-template-modal',
  templateUrl: './gift-template-modal.component.html',
  styleUrls: ['./gift-template-modal.component.scss'],
})
export class GiftTemplateModalComponent implements OnInit, OnDestroy {
  // @ViewChild('newSwiper') newSwiper: any;
  // @ViewChild(SwiperComponent) componentRefer!: SwiperComponent;
  @ViewChild('slickCatModal') slickCatModal!: SlickCarouselComponent;
  @Output() emitBackToCategories = new EventEmitter();
  @Output() emitCloseEvent = new EventEmitter();
  public emitObj = { apiCalled: false, isClose: false };
  public slideNavConfig = {
    slidesToShow: 3,
    slidesToScroll: 1,
    dots: false,
    prevArrow:
      '<a class="slickCircularArrow slickNavPrev"><em class="icon-arrow-prev"></em></a>',
    nextArrow:
      '<a class="slickCircularArrow slickNavNext"><em class="icon-arrow-next"></em></a>',
    infinite: false,
  };
  public slideConfig = {
    slidesToShow: 3,
    slidesToScroll: 1,
    dots: false,
    prevArrow:
      '<a class="slickCircularArrow slickNavPrev"><em class="icon-arrow-prev"></em></a>',
    nextArrow:
      '<a class="slickCircularArrow slickNavNext"><em class="icon-arrow-next"></em></a>',
    asNavFor: '.slider-for',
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
  imagePath: any = './assets/images/upload_image.png';
  public fileModel: any = null;
  public giftCertificateModel = {} as IgiftCertificate;
  public giftCertificateValidity = {} as IGiftCertificateValidity;
  public giftTypes = GiftTypes;
  public giftTemplateList = [];
  public giftCategoryTemplateList = [];
  public editId: any = null;
  public minDate: Date;
  public maxDefaultDate: Date;
  public addNewTemplate = false;
  public selectedSlide: any;
  public fileDemensionNotMatch = false;
  public spinnerVisible = false;
  public isNoRecordFound = false;

  public slideCateConfig = {
    slidesToShow: 1,
    variableWidth: true,
    infinite: false,
    prevArrow:
      '<a class="slickCircularArrow slickNavprev"><em class="icon-arrow-prev"></em></a>',
    nextArrow:
      '<a class="slickCircularArrow slickNavNext"><em class="icon-arrow-next"></em></a>',
  };
  public categoryCollection = [];
  public currentMenuIndex = 0;
  public swiperPrevButton = true;
  public swiperNextButton = true;
  public activeCategoryId = Guid.EMPTY;
  private ngUnsubscribe$ = new Subject<void>();

  public nextRelativeOrder: any = 100;
  public isButtonDisabled = false;
  constructor(
    public datepipe: DatePipe,
    private alertService: ToastrService,
    private giftsManagementService: GiftsManagementService,
    private media: Media
  ) {
    this.giftCertificateModel.giftCertificateValidity =
      this.giftCertificateValidity;
    this.giftCertificateModel.relativeOrder = null;
    this.minDate = new Date();
    this.maxDefaultDate = new Date(
      new Date().setFullYear(new Date().getFullYear() + 1)
    );
  }

  ngOnInit(): void {
    this.getGiftCertificateTemplates();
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
  }

  prevSlide(): void {
    if (this.currentMenuIndex != 0) {
      const indx = this.currentMenuIndex - 1;
      // this.componentRefer.setIndex(indx);
      // let item = this.giftTemplateList[indx];
      // this.activeCategoryId = item.id;
      // this.giftCategoryTemplateList = this.giftTemplateList[indx].gifTemplateViewModel;
      // this.giftCertificateModel.categoryId = this.activeCategoryId;
    }
  }

  nextSlide(): void {
    const indx = this.currentMenuIndex + 1;
    // this.componentRefer.setIndex(indx);
    // let item = this.giftTemplateList[indx];
    // this.activeCategoryId = item.id;
    // this.giftCategoryTemplateList = this.giftTemplateList[indx].gifTemplateViewModel;
    // this.giftCertificateModel.categoryId = this.activeCategoryId;
  }

  getGiftCertificateTemplates(): void {
    const model = {
      GiftType: this.giftTypes[1].id,
      OrderBy: '',
    };
    this.giftsManagementService
      .getGiftCertificateTemplates(model)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((result) => {
        this.giftTemplateList = [];
        if (result?.data) {
          this.giftTemplateList = result?.data.giftCategoryViewModel;

          this.categoryCollection = this.giftTemplateList.filter((item) => {
            return item.id !== Guid.EMPTY;
          });
          this.giftCategoryTemplateList =  this.giftTemplateList[0].gifTemplateViewModel;
          const st = sessionStorage.getItem('giftCategoryId');
          if (st) {
            this.activeCategoryId = st;
            this.giftCertificateModel.categoryId = this.activeCategoryId;

            const findIndex = this.giftTemplateList.findIndex(
              (x) => x.id == st
            );
            this.swiperPrevButton = findIndex == 0 ? false : true;
            setTimeout(() => {
              if (findIndex > 0) {
                // this.slickCatModal.slickGoTo(findIndex);
                // this.componentRefer.setIndex(findIndex);
                this.giftCategoryTemplateList = this.giftTemplateList[findIndex].gifTemplateViewModel;
                // let maxNo = Math.max.apply(
                //   Math,
                //   this.giftCategoryTemplateList
                //     .filter((g) => g.relativeOrder != 9999)
                //     .map(function (o) {
                //       return o.relativeOrder;
                //     })
                // );
                const filteredRelativeOrder = this.giftCategoryTemplateList.filter((g:any) => g.relativeOrder != 9999).map((o: any) => o.relativeOrder);
        const maxNo = Math.max(...filteredRelativeOrder);
                // if (maxNo == '-Infinity') {
                //   this.nextRelativeOrder = 100;
                // } else
                if (maxNo === 999) {
                  this.nextRelativeOrder = null;
                } else {
                  this.nextRelativeOrder = maxNo + 1;
                }
              } else {
                this.giftCategoryTemplateList =
                  this.giftTemplateList[0].gifTemplateViewModel;
                var maxNo = Math.max.apply(
                  Math,
                  this.giftCategoryTemplateList
                    .filter((g) => g.relativeOrder != 9999)
                    .map(function (o) {
                      return o.relativeOrder;
                    })
                );
                if (maxNo == '-Infinity') {
                  this.nextRelativeOrder = 100;
                } else if (maxNo === 999) {
                  this.nextRelativeOrder = null;
                } else {
                  this.nextRelativeOrder = maxNo + 1;
                }
              }
            }, 700);
          }
        }
        if (result.length == 0) {
          this.isNoRecordFound = true;
        }
      });
  }
  categoryChange() {
    var gcTemplate = this.giftTemplateList.filter(
      (x) => x.id == this.giftCertificateModel.categoryId
    );
    this.giftCategoryTemplateList = this.giftTemplateList.filter(
      (x) => x.id == this.giftCertificateModel.categoryId
    )[0].gifTemplateViewModel;
    var maxNo = Math.max.apply(
      Math,
      gcTemplate[0].gifTemplateViewModel
        .filter((g) => g.relativeOrder != 9999)
        .map(function (o) {
          return o.relativeOrder;
        })
    );
    if (maxNo == '-Infinity') {
      this.giftCertificateModel.relativeOrder = 100;
    } else if (maxNo === 999) {
      this.giftCertificateModel.relativeOrder = null;
    } else {
      this.giftCertificateModel.relativeOrder = maxNo + 1;
    }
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
          let isMatchWidth = width == 600;
          let isMatchHeight = height >= 350 && height <= 360;
          if (!isMatchWidth || !isMatchHeight) {
            this.fileDemensionNotMatch = true;
            //formData.form.get('fileId').setErrors({ 'incorrect': true });
            this.alertService.error('Image size should be 600x350');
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
              this.media
                .uploadImages(event.target.files[i])
                .pipe(takeUntil(this.ngUnsubscribe$))
                .subscribe((result) => {
                  if (result.data != null) {
                    this.fileModel = result.data;
                    this.giftCertificateModel.fileModel = this.fileModel;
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

  closeComponent(): void {
    this.emitCloseEvent.emit(this.emitObj);
  }

  delete(id): void {
    const model = {
      GiftCertificateId: id,
    };
    this.giftsManagementService
      .deleteGiftCertificate(model)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((result) => {
        this.alertService.success('Gift card has been removed successfully');

        this.giftCategoryTemplateList = this.giftCategoryTemplateList.filter(
          function (item) {
            return item.id !== id;
          }
        );
        this.giftTemplateList.forEach((o) => {
          o.gifTemplateViewModel = o.gifTemplateViewModel.filter(
            (s) => s.id != id
          );
        });
        let maxNo = Math.max.apply(
          Math,
          this.giftCategoryTemplateList
            .filter((g) => g.relativeOrder != 9999)
            .map(function (o) {
              return o.relativeOrder;
            })
        );
        if (maxNo == '-Infinity') {
          this.nextRelativeOrder = 100;
        } else if (maxNo === 999) {
          this.nextRelativeOrder = null;
        } else {
          this.nextRelativeOrder = maxNo + 1;
        }

        if (this.giftCategoryTemplateList.length == 0) {
          this.isNoRecordFound = true;
        }
      });
  }
  update(id): void {
    this.editId = id;
    const selectedObj = this.giftCategoryTemplateList.find((x) => x.id === id);
    this.giftCertificateModel.name = selectedObj.templateName;
    this.giftCertificateModel.fileId = selectedObj.fileId;
    this.giftCertificateModel.relativeOrder =
      selectedObj.relativeOrder === 9999 || selectedObj.relativeOrder === null
        ? this.nextRelativeOrder
        : selectedObj.relativeOrder;
    this.giftCertificateModel.filePath = selectedObj.actualPath;
    this.giftCertificateModel.categoryId = selectedObj.categoryId;
    this.imagePath = selectedObj.filePath;
    this.addNewTemplate = !this.addNewTemplate;
    this.giftCertificateModel.fileModel = null;
    this.fileModel = null;
  }

  handleTemplateClick(): void {
    this.addNewTemplate = !this.addNewTemplate;
    this.editId = null;
    this.giftCertificateModel.name = '';
    this.giftCertificateModel.fileId = null;
    this.giftCertificateModel.relativeOrder = this.nextRelativeOrder;
    this.imagePath = './assets/images/upload_image.png';
  }
  submit() {
    this.isButtonDisabled = true;
    if (this.editId == null && this.fileModel == null) {
      this.alertService.error('Please upload template image.');
      this.isButtonDisabled = false;
      return;
    }

    if (
      this.giftCertificateModel.relativeOrder != null &&
      parseInt(this.giftCertificateModel.relativeOrder) > 999
    ) {
      this.alertService.error(
        'Relative order value should not be greater than 999'
      );
      this.isButtonDisabled = false;
      return true;
    }
    if (
      this.giftCertificateModel.relativeOrder != null &&
      parseInt(this.giftCertificateModel.relativeOrder) < 100
    ) {
      this.alertService.error(
        'Relative order value should be greater or equal than 100 '
      );
      this.isButtonDisabled = false;
      return true;
    }

    const model = {
      Filemodel: this.fileModel,
      Id: this.editId == null ? Guid.createEmpty().toString() : this.editId,
      Name: this.giftCertificateModel.name,
      GiftPrice: 0,
      Qty: 0,
      GiftCertificateValidity: {
        ValidFrom: this.minDate,
        ValidTo: this.maxDefaultDate,
      },
      FileId:
        this.editId == null ? Guid.EMPTY : this.giftCertificateModel.fileId,
      FilePath: this.editId == null ? '' : this.giftCertificateModel.filePath,
      GiftType: this.giftTypes[1].id,
      IsActive: true,
      relativeOrder:
        this.giftCertificateModel.relativeOrder === ''
          ? null
          : this.giftCertificateModel.relativeOrder,
      CategoryId: this.giftCertificateModel.categoryId,
    };
    if (model.relativeOrder != null) {
      var checkRelativeOrder = this.giftCategoryTemplateList.filter(
        (gift) =>
          gift.relativeOrder === parseInt(model.relativeOrder) &&
          gift.relativeOrder != null &&
          (gift.id == Guid.EMPTY || model.Id != gift.id)
      );
      if (checkRelativeOrder.length > 0) {
        this.alertService.error(
          'Relative order is duplicate with ' +
            checkRelativeOrder[0].templateName
        );
        this.isButtonDisabled = false;
        return true;
      }
    }

    this.giftsManagementService
      .insertGiftCertificate(model)
      .subscribe((result) => {
        this.emitObj.apiCalled = true;
        this.isButtonDisabled = false;
        this.getGiftCertificateTemplates();
        // setTimeout(() => {
        //   if (this.slickCatModal) {
        //     this.slickCatModal.unslick();
        //   }
        // }, 1500);
        this.addNewTemplate = !this.addNewTemplate;
        if (this.editId == null) {
          this.alertService.success('Gift card template added successfully');
        } else {
          this.alertService.success('Gift card template updated successfully');
        }
        this.editId = null;
        this.fileModel = null;
      });
  }

  currentSlide(slide): void {
    this.selectedSlide = slide;
  }

  afterCatSliderChange(event): void {
    this.giftCategoryTemplateList =
      this.giftTemplateList[event.currentSlide].gifTemplateViewModel;
  }

  goToIndex(item: any, index: number): void {
    // this.slickCatModal.slickGoTo(index);
    this.activeCategoryId = item.id;
    this.giftCategoryTemplateList =
      this.giftTemplateList[index].gifTemplateViewModel;
    this.giftCertificateModel.categoryId = this.activeCategoryId;
    sessionStorage.setItem('giftCategoryId', item.id);
    var maxNo = Math.max.apply(
      Math,
      this.giftCategoryTemplateList
        .filter((g) => g.relativeOrder != 9999)
        .map(function (o) {
          return o.relativeOrder;
        })
    );
    if (maxNo == '-Infinity') {
      this.nextRelativeOrder = 100;
    } else if (maxNo === 999) {
      this.nextRelativeOrder = null;
    } else {
      this.nextRelativeOrder = maxNo + 1;
    }
  }

  goBackToCatList(): void {
    this.emitBackToCategories.emit(true);
  }

  // ON DESTROY UNSUBSCRIBE THE SUBSCRIPTION
  ngOnDestroy(): void {
    sessionStorage.removeItem('giftCategoryId');
    this.ngUnsubscribe$.next();
    this.ngUnsubscribe$.complete();
  }
}
