import { HttpEvent, HttpEventType, HttpProgressEvent } from '@angular/common/http';
import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Address, CustomerAddressService, EMPTY_GUID, KitchenImages, MediaService } from '@cookingenie/utility';
import { HttpResponse } from '@microsoft/signalr';
import { Subject, map, takeUntil } from 'rxjs';

@Component({
  selector: 'cg-add-kitchen-images',
  templateUrl: './add-kitchen-images.component.html',
  styleUrls: ['./add-kitchen-images.component.scss'],
})
export class AddKitchenImagesComponent {

  @Input() kitchenImages: KitchenImages[] = [];
  @Output() emitOnUploadKitchenImage = new EventEmitter();
  @Output() emitOnDeleteKitchenImage = new EventEmitter();
  private ngUnsubscribe$ = new Subject();

  constructor(private addressService: CustomerAddressService,
    private mediaService: MediaService,) {

  }

  onDeleteImage(event: any): void {
    if (event && event.item) {
      this.kitchenImages.splice(event.index, 1);
      //this.emitOnAddKitchenImage.emit(this.fileModel);
      if (event.item.kitchenImageId && event.item.kitchenImageId != EMPTY_GUID) {
        this.addressService.removeKitchenImage(event.item.kitchenImageId)
          .subscribe((res: any) => {
            //kitchen image has been deleted
          });
      }
      else {
        if (event.item.name) {
          this.emitOnDeleteKitchenImage.emit(event);
        }

      }

    }
  }

  onUploadFiles(fileData: File): void {
    const fileIdx = this.kitchenImages.length;
    this.mediaService.uploadImages(fileData, true)
      .pipe(
        takeUntil(this.ngUnsubscribe$),
        map((event: HttpEvent<HttpResponse | HttpProgressEvent>) => {
          if (event.type === HttpEventType.Sent) {
            this.kitchenImages.push({
              filePath: fileData.name,
              isUploading: true,
              progress: 20
            });
          }
          if (event.type === HttpEventType.UploadProgress && fileIdx === this.kitchenImages.length - 1) {
            this.kitchenImages[fileIdx].progress = Math.round((100 / (event.total || 0)) * event.loaded);
            return null;
          } else if (event.type === HttpEventType.Response && fileIdx === this.kitchenImages.length - 1) {
            this.kitchenImages[fileIdx].progress = 100;
            this.kitchenImages[fileIdx].isUploading = false;
            return event.body;
          } else {
            return null;
          }
        })
      )
      .subscribe((result: any) => {
        if (result && result.data != null && fileIdx === this.kitchenImages.length - 1) {
          this.kitchenImages[fileIdx].name = result.data.name;
          this.kitchenImages = [...this.kitchenImages];
          this.emitOnUploadKitchenImage.emit(result.data);
        }
      });

  }

}
