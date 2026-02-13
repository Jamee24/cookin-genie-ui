import { ChangeDetectorRef, Component, ElementRef, EventEmitter, Input, Output, TemplateRef, ViewChild } from '@angular/core';
import { BsModalRef, BsModalService, ModalOptions } from 'ngx-bootstrap/modal';
import { ImageCroppedEvent } from 'ngx-image-cropper';
import { NgxSpinnerService } from 'ngx-spinner';
import { ToastrService } from 'ngx-toastr';
import Compressor from 'compressorjs';
import { Media } from '@cookingenie/utility';
import { Subject, takeUntil } from 'rxjs';

@Component({
  selector: 'app-order-image-upload',
  templateUrl: './order-image-upload.component.html',
  styleUrl: './order-image-upload.component.scss',
})
export class OrderImageUploadComponent {
  @Input() orderImg=[];
  @Input() disableUplaodImg=false;
  @Output() emitOrderImages = new EventEmitter();
  @ViewChild('fileInput') fileInput!: ElementRef;
  public orignalImage='';
  temporignalImage: any = '';
  public tempFileData = {
    name: '',
    type: '',
    webkitRelativePath: '',
  };
  public fileTemplateRef: any = null;
  public bsModalRef?: BsModalRef;
  public croppedImages= [];
  public fileDataInfo = {
    name: '',
    size: 0,
  };
  public imagePath!:ArrayBuffer|string|null;
  public imageExists=false;
  public imageDialog=false;
  public orderImgSrc='';
  private ngUnsubscribe$ = new Subject<void>();

  constructor(private alertService: ToastrService, private modalService: BsModalService,private spinnerService:NgxSpinnerService,private mediaService: Media, private cdr: ChangeDetectorRef){}

  onFileUpload(event:any,template: TemplateRef<any>):void{
    const allowedTypes = ['image/jpg', 'image/png', 'image/jpeg'];
    const maxFileSize = 25 * 1024 * 1024;
    const reader = new FileReader();
    if (event.target.files && event.target.files.length > 0) {
      const file = event.target.files[0];
      if (!allowedTypes.includes(file.type)) {
        this.alertService.error('Incorrect file type! File accepted: png, jpg');
        return; 
      }
      if(file.size>maxFileSize){
        this.alertService.error('File size exceeded! Should be less than 25 MB');
        return; 
      }
      this.tempFileData.name = file.name;
      this.tempFileData.type = file.type;
      this.tempFileData.webkitRelativePath = file.webkitRelativePath;
      const img = new Image();
      img.src = window.URL.createObjectURL(file);
      reader.readAsDataURL(file);
      reader.onload = (e: any) => {
        setTimeout(() => {
          window.URL.revokeObjectURL(img.src);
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
        }, 500);
      }
    }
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
    const croppedImage = event.base64; 
    this.imagePath = croppedImage; 
    this.imageExists = true; 
  }

  cancelUpload(): void {
    this.tempFileData = {
      name: '',
      type: '',
      webkitRelativePath: '',
    };
    this.orignalImage = '';
    this.imagePath = null;
    this.fileInput.nativeElement.value = '';
  }

  confirmImageCropped(): void {
    this.spinnerService.show();    
    const self = this;    
    const file = this.dataURLtoFile(this.imagePath as string, self.tempFileData.name);
    new Compressor(file, {
      quality: 0.6,
      convertSize: 100000,
      // convertTypes: ['image/png'],
      convertTypes: ['image/png', 'image/webp'],
      success(result) {
        const fileObj = new File([result], `${file.name}`, { type: result.type });
        self.uploadImageMedia(fileObj);
        const reader = new FileReader();
        reader.readAsDataURL(result);
        reader.onloadend = (e: any) => {
          self.imagePath = reader.result;
          self.imageExists = true;
          self.croppedImages.push(self.imagePath as string);
          self.fileDataInfo.name = fileObj.name;
          self.fileDataInfo.size = fileObj.size;
          self.bsModalRef?.hide();
          self.cdr.detectChanges();
          self.orignalImage = '';
          self.clearFileInput();
        };
      },
      error(err) {
        self.spinnerService.hide();
        self.alertService.error(err.message);
        self.bsModalRef?.hide();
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

  deleteImage(index: number,type:number): void {
    if(type==1){
      this.orderImg.splice(index,1);
    }
    if(type===2){
    if (index > -1 && index < this.croppedImages.length) {
      this.croppedImages.splice(index, 1);
      const n = this.orderImg.length + index-1;
      this.orderImg.splice(n,1)
    }}
    this.emitOrderImages.emit(this.orderImg);
  }

  uploadImageMedia(data: any): void {
    this.mediaService.uploadImages(data)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((result) => {
        if (result) {
          this.orderImg.push(result?.data);
          this.emitOrderImages.emit(this.orderImg);          
          this.spinnerService.hide();
        }
      });
  }

  openImageDialog(imgSrc:string):void{
    this.imageDialog=!this.imageDialog;
    this.orderImgSrc=imgSrc;
  }

  clearFileInput(): void {
    this.fileInput.nativeElement.value = '';
  }

}
