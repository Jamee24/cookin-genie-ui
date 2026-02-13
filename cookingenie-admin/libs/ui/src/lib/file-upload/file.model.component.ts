import { CommonModule } from '@angular/common';
import {
  Component,
  ElementRef,
  Input,
  Output,
  EventEmitter,
  ViewChild,
  ViewEncapsulation,
  OnChanges,
} from '@angular/core';
import { Options, ImageResult, ImageToDataUrlDirective } from 'ngx-image2dataurl';
import { ToastrService } from 'ngx-toastr';
@Component({
  selector: 'app-file-model',
  standalone: true,
  imports: [CommonModule, ImageToDataUrlDirective],
  template: `<label class="roudedFileUploadWrap mb-0" for="input-file-now">
    <span class="innerWrap">
      <input type="file" id="input-file-now" class= "file-upload" #fileInput [imageToDataUrl]="options" (imageSelected)="selected($event)">
      <img [src]="defaulImg" *ngIf="defaulImg != null" class="img-fluid" />
    </span>
    <a href="javascript:void(0);" class="button button-orange" id=add_img
      ><em class="icon-plus"></em
    ></a>
  </label>`,
  styleUrls: [],
  encapsulation: ViewEncapsulation.None,
})
export class FileModelComponent implements OnChanges {
  @Input() filter: any = '';
  @Input() inPutImagePath: any = null;
  defaulImg = null;
  @Output() output: EventEmitter<any> = new EventEmitter<any>();
  maxFileSize = 5242880;
  protected element: ElementRef;
  options: Options = {
    resize: {
      maxHeight: 570,
      maxWidth: 900,
    },
    allowedExtensions: ['jpg', 'jpeg', 'png', 'gif'],
  };
  @ViewChild('fileInput') fileInput: ElementRef;
  fileName = '';

  constructor(private toastr: ToastrService, element: ElementRef) {
    this.element = element;
  }
  ngOnChanges() {
    this.defaulImg = this.inPutImagePath;
  }

  selected(imageResult: ImageResult) {
    if (imageResult.error) {
      this.toastr.warning(imageResult.error);
    } else {
      this.defaulImg =
        (imageResult.resized && imageResult.resized.dataURL) ||
        imageResult.dataURL;
      this.output.emit(imageResult);
    }
  }
}
