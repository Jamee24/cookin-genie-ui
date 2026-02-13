import { Component, OnInit } from '@angular/core';
import { EditOrderImageService, Media, OrderService } from '@cookingenie/utility';
import { ToastrService } from 'ngx-toastr';
import { Guid } from 'guid-typescript';
@Component({
  selector: 'app-upload-order-image',
  templateUrl: './upload-order-image.component.html',
  styleUrls: ['./upload-order-image.component.scss'],
})
export class UploadOrderImageComponent implements OnInit {
  public orderId: any;
  public index: number = 0;
  public fileModel: any = [];
  public images = [];
  constructor(
    private Media: Media,
    private _alertService: ToastrService,
    private editOrderImageService: EditOrderImageService,
    private orderService: OrderService
  ) {
    this.editOrderImageService.addOrderImageObs.subscribe((result) => {
      this.orderId = result.orderId;
    });
  }

  ngOnInit(): void {
    this.getOrderImage();
  }

  onFileChange(event): void {
    if (event.target.files && event.target.files[0]) {
      var reader = new FileReader();
      var filesAmount = event.target.files.length;
      for (let i = 0; i < filesAmount; i++) {
        this.Media.uploadImages(event.target.files[i]).subscribe((result) => {
          if (result.data != null) {
            reader.readAsDataURL(event.target.files[0]);
            reader.onload = (_event) => {
              result.data.filePath = reader.result;
            };
            this.fileModel.push(result.data);
            this.images.push(result.data);
          }
        });
      }
    }
  }
  toggleBar(): void {
    this.editOrderImageService.toggleEditOrderImageBar({
      orderId: 0,
      flag: false,
    });
  }

  submit(): void {
    if (this.fileModel.length > 0) {
      var model = {
        orderId: this.orderId,
        fileModel: this.fileModel,
      };
      this.orderService
        .uploadOrderImage(model, this.orderId)
        .subscribe((result) => {
          this._alertService.success('Successfully inserted');
          this.toggleBar();
        });
    } else {
      this._alertService.error('Please select atleast one image');
    }
  }
  getOrderImage(): void {
    this.orderService.getOderImage(this.orderId).subscribe((result) => {
      result?.data?.forEach((x) => {
        this.images.push(x);
      });
    });
  }

  removeImage(index, image): void {
    if (image.id != Guid.EMPTY && image.id != 0) {
      this.orderService.RemoveOrderImage(image.id).subscribe((result) => {
        this._alertService.success('Successfully removed');
      });
    }
    this.images.splice(index, 1);
    this.fileModel.splice(index, 1);
  }
}
