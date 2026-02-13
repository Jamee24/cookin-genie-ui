import {
  ChangeDetectorRef,
  Component,
  ElementRef,
  EventEmitter,
  Input,
  OnChanges,
  OnInit,
  Output,
  SimpleChanges,
  TemplateRef,
  ViewChild,
  ViewEncapsulation,
} from '@angular/core';
import { BsModalRef, BsModalService, ModalOptions } from 'ngx-bootstrap/modal';
import { ImageCroppedEvent, ImageCropperModule } from 'ngx-image-cropper';
import { ToastrService } from 'ngx-toastr';
import Compressor from 'compressorjs';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-image-upload',
  standalone: true,
  imports: [CommonModule, ImageCropperModule, FormsModule],
  templateUrl: './image-upload.component.html',
  styleUrls: ['./image-upload.component.scss'],
  encapsulation: ViewEncapsulation.None,
})
export class ImageUploadComponent implements OnInit, OnChanges {
  @ViewChild('fileInput') fileInput!: ElementRef;
  @Output() emitOutput = new EventEmitter();
  @Output() removeBannerImage = new EventEmitter();
  @Input() inputImagePath: any = null;
  @Input() hasCoverImage = false;
  @Input() MinImageWidth = 500;
  @Input() AspectImageRatio: any = 16 / 8;
  @Input() CropedImageWidth: number = 900;
  @Input() ResizeImageMinWidth: number = 900;
  @Input() HasRoundedBox: boolean;
  @Input() HasViewOnlyMode: boolean;
  @Input() coverImageType: number = 1;
  @Input() showRatioOption = false;
  @Input() uploadUIType = 1;
  @Input() showInlineSpinner = false;
  @Input() uploadImageText = 'Add a Thumbnail Photo';
  @Input() thumnailFileBlockSizeClass = ''
  public bsModalRef?: BsModalRef;
  public imagePath: any = './assets/images/placeholder-image.jpg';
  public spinnerVisible = false;
  orignalImage: any = '';
  croppedImage: any = '';
  temporignalImage: any = '';
  public tempFileData = {
    name: '',
    type: '',
    webkitRelativePath: '',
  };
  public hasImageFound = false;
  public fileDataInfo = {
    name: '',
    size: 0,
  };
  public fileTemplateRef: any = null;

  constructor(
    private modalService: BsModalService,
    private alertService: ToastrService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.getRatioClass();
  }

  getRatioClass(): string {
    let returnClass = '';
    switch(this.AspectImageRatio){
      case 1/1:
        returnClass = 'ratio_1_1';
        break;
      case 3/2:
        returnClass = 'ratio_3_2';
        break;
      case 4/3:
        returnClass = 'ratio_4_3';
        break;
      case 16/4:
        returnClass = 'ratio_16_4';
        break;
      case 16/5:
        returnClass = 'ratio_16_5';
        break;
      case 16/9:
        returnClass = 'ratio_16_9';
        break;
      default:
        returnClass = 'ratio_16_8';
        break;
    }
    return returnClass;
  }

  delete() {
    this.imagePath = './assets/images/placeholder-image.jpg';
    this.hasImageFound = false;
    this.removeBannerImage.emit();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes) {
      if (this.inputImagePath) {
        this.imagePath = this.inputImagePath;
        this.hasImageFound = true;
      }
    }
  }

  fileModelChange(event: any, template: TemplateRef<any>): void {
    let reader = new FileReader();
    if (event.target.files && event.target.files.length > 0) {
      let file = event.target.files[0];
      this.tempFileData.name = file.name;
      this.tempFileData.type = file.type;
      this.tempFileData.webkitRelativePath = file.webkitRelativePath;
      const img = new Image();
      img.src = window.URL.createObjectURL(file);
      reader.readAsDataURL(file);
      reader.onload = (e: any) => {
        setTimeout(() => {
          let width = img.naturalWidth;
          let height = img.naturalHeight;
          window.URL.revokeObjectURL(img.src);
          if (width < this.MinImageWidth) {
            this.alertService.error(
              `Selected image is too small: Minimum width of the image should be ${this.MinImageWidth} pixels.`
            );
            return;
          } else {
            this.orignalImage = event;
            this.temporignalImage = event;
            let data: any = {
              orignalImage: this.orignalImage,
              name: this.tempFileData.name,
              type: this.tempFileData.type,
              webkitRelativePath: this.tempFileData.webkitRelativePath,
              file: event,
            };
            this.fileTemplateRef = template;
            this.openModal(template);
          }
        }, 500);
      };
    }
  }

  cancelUpload(): void {
    this.tempFileData = {
      name: '',
      type: '',
      webkitRelativePath: '',
    };
    this.imagePath = './assets/images/placeholder-image.jpg';
    this.orignalImage = '';
    this.croppedImage = '';
    this.fileInput.nativeElement.value = '';
  }

  openModal(template: TemplateRef<any>) {
    const initialState: ModalOptions = {
      animated: true,
      backdrop: true,
      ignoreBackdropClick: true,
      keyboard: false,
      class: 'cropperModalWrapper',
    };
    this.bsModalRef = this.modalService.show(template, initialState);
  }

  imageCropped(event: ImageCroppedEvent) {
    this.croppedImage = event.base64;
    this.imagePath = this.croppedImage;
  }

  confirmImageCropped(): void {
    const self = this;
    self.showInlineSpinner = true;
    const file = self.dataURLtoFile(this.croppedImage, self.tempFileData.name);
    new Compressor(file, {
      quality: 0.6,
      convertSize: 100000,
      // convertTypes: ['image/png'],
      convertTypes: ['image/png', 'image/webp'],
      success(result) {
        const fileObj = new File([result], `${file.name}`, { type: result.type });
        self.emitOutput.emit(fileObj);
        const reader = new FileReader();
        reader.readAsDataURL(result);
        reader.onloadend = (e: any) => {
          self.imagePath = reader.result;
          self.hasImageFound = true;
          self.fileDataInfo.name = fileObj.name;
          self.fileDataInfo.size = fileObj.size;
          self.bsModalRef?.hide();
          self.cdr.detectChanges();
          self.orignalImage = '';
          // setTimeout(() => {
          //   self.orignalImage = self.temporignalImage;
          //   self.openModal(self.fileTemplateRef);
          // }, 2000);
        };
      },
      error(err) {
        // self.hasImageFound = false;
        self.alertService.error(err.message);
        self.bsModalRef?.hide();
        self.showInlineSpinner = false;
      },
    });
  }

  dataURLtoFile(dataurl: any, filename: any) {
    const splitName = filename.split('.');
    let arr = dataurl.split(','),
      mime = arr[0].match(/:(.*?);/)[1],
      bstr = atob(arr[1]),
      n = bstr.length,
      u8arr = new Uint8Array(n);
    while (n--) {
      u8arr[n] = bstr.charCodeAt(n);
    }
    const fileExtension = mime.split('/');
    return new File([u8arr], `${splitName[0]}.${fileExtension[1]}`, {
      type: mime,
    });
  }

  formatBytes(bytes: any, digits = 2) {
    // if (!+bytes) return '0 Bytes'
    // const k = 1024
    // const dm = decimals < 0 ? 0 : decimals
    // const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB', 'PB', 'EB', 'ZB', 'YB']
    // const i = Math.floor(Math.log(bytes) / Math.log(k))
    const bytesToMegaBytes = (bytes / (1024 * 1024)).toFixed(digits);
    return `${bytesToMegaBytes} MB`;
  }

  clearFileInput(): void {
    this.fileInput.nativeElement.value = '';
  }
}
