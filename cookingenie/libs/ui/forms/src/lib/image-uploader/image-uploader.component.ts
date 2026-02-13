import { ToastrService } from '@cookingenie/toastr';
/* eslint-disable @typescript-eslint/no-explicit-any */
import { ChangeDetectionStrategy, ChangeDetectorRef, Component, ElementRef, EventEmitter, Input, OnDestroy, Output, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IconsComponent } from '@cookingenie/icons';
import { ButtonModule } from '@cookingenie/button';
import { DialogComponent, UiDialogModule } from '@cookingenie/dialog';
import { ImageCroppedEvent, ImageCropperModule } from 'ngx-image-cropper';
import { DndDirective, EMPTY_GUID, KitchenImages, MediaService } from '@cookingenie/utility';
import { Subject, map, takeUntil } from 'rxjs';
import Compressor from 'compressorjs';
import { SpinnerService } from '@cookingenie/ui/spinner';
import { HttpEvent, HttpEventType, HttpProgressEvent } from '@angular/common/http';
import { HttpResponse } from '@microsoft/signalr';

@Component({
  selector: 'cg-image-uploader',
  standalone: true,
  imports: [CommonModule, IconsComponent, ButtonModule, UiDialogModule, ImageCropperModule, DndDirective],
  templateUrl: './image-uploader.component.html',
  styleUrls: ['./image-uploader.component.scss'],
  
})
export class ImageUploaderComponent implements OnDestroy {

  @ViewChild('imageCropModalRef') imageCropModalRef!: DialogComponent;
  @ViewChild('fileInput') fileInput!: ElementRef;
  @Input() data: KitchenImages[] = [];
  @Input() showGlobalSpinner = false;
  @Output() emitFileCollection = new EventEmitter();
  @Output() deleteImage$ = new EventEmitter<any>();
  public orignalImage = '';
  public croppedImage: any = '';
  public tempFileData = {
    name: '',
    type: '',
    size: '',
    filePath: null,
    webkitRelativePath: '',
  };
  public fileDataInfo = {
    name: '',
    size: 0
  }
  public fileModel: any[] = [];
  public showProgressLoader = false;
  public AspectImageRatio = 16 / 9;
  public CropedImageWidth = 500;
  public ResizeImageMinWidth = 500;
  private ngUnsubscribe$ = new Subject();

  constructor(
    private mediaService: MediaService,
    private alertService: ToastrService,
    private cdr: ChangeDetectorRef,
    private spinnerService: SpinnerService,
  ) { }

  deleteImage(item: any, index: number): void {
    const obj = {
      index: index,
      item: item,
    }
    this.deleteImage$.emit(obj);
    this.fileInput.nativeElement.value = ''; 
  }

  onFileUpload(event: any): void {
    const allowedTypes = ['image/jpg', 'image/png', 'image/jpeg'];
    const maxFileSize = 20 * 1024 * 1024;
    const reader = new FileReader();
    if (event.target.files && event.target.files.length > 0) {
      const file = event.target.files[0];
      if (!allowedTypes.includes(file.type)) {
        this.alertService.error('Incorrect file type! File accepted: png, jpg, jpeg');
        return; 
      }
      if(file.size>maxFileSize){
        this.alertService.error('File size exceeded! Should be less than 20 MB');
        return; 
      }
      const img = new Image();
      img.src = window.URL.createObjectURL(file);
      reader.readAsDataURL(file);
      reader.onload = (e: any) => {
        setTimeout(() => {
          window.URL.revokeObjectURL(img.src);
          const filesAmount = event.target.files.length;
          for (let i = 0; i < filesAmount; i++) {
            this.orignalImage = event;
            this.tempFileData.name = file.name;
            this.imageCropModalRef.openModal();
          }
        }, 500);
      }
    }
  }

  imageCropped(event: ImageCroppedEvent) {
    this.croppedImage = event.base64;
  }

  uploadImageMedia(fileData: File): void {
    this.emitFileCollection.emit(fileData);
    
  }

  confirmImageCropped(): void {
    
    this.showProgressLoader = true;
    // eslint-disable-next-line @typescript-eslint/no-this-alias
    const self = this;
    const file = self.dataURLtoFile(this.croppedImage, self.tempFileData.name);
    new Compressor(file, {
      quality: 0.7,
      convertSize: 100000,
      convertTypes: ['image/png'],
      success(result) {
        const fileObj = new File([result], `${file.name}`, { type: result.type });
        self.uploadImageMedia(fileObj);
        const reader = new FileReader();
        reader.readAsDataURL(result);
        reader.onloadend = (e: any) => {
          // self.tempFileData.filePath = reader.result;
          // self.hasImageFound = true;
          self.fileDataInfo.name = fileObj.name;
          self.fileDataInfo.size = fileObj.size;
          self.tempFileData = {
            name: '',
            type: '',
            size: '',
            filePath: null,
            webkitRelativePath: '',
          };
          self.imageCropModalRef.closeModal();
          self.cdr.detectChanges();

        };
      }, error(err) {
        // self.hasImageFound = false;
        self.alertService.error(err.message);
        self.imageCropModalRef.closeModal();
        self.showProgressLoader = false;
        self.spinnerService.hideSpinner();
      },
    });
  }

  dataURLtoFile(dataurl: any, filename: any) {
    const splitName = filename.split('.');
    const arr = dataurl.split(','), mime = arr[0].match(/:(.*?);/)[1], bstr = atob(arr[1]);
    let n = bstr.length;
    const u8arr = new Uint8Array(n);
    while (n--) {
      u8arr[n] = bstr.charCodeAt(n);
    }
    const fileExtension = mime.split('/');
    return new File([u8arr], `${splitName[0]}.${fileExtension[1]}`, { type: mime });
  }

  ngOnDestroy(): void {
    this.ngUnsubscribe$.next(true);
    this.ngUnsubscribe$.complete();
  }

}
