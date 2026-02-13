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
import { Options, ImageResult } from 'ngx-image2dataurl';
import { ToastrService } from 'ngx-toastr';
@Component({
  selector: 'app-upload-file-model',
  standalone: true,
  imports: [CommonModule],
  template: `<div>
    <!-- <input type="file" id="input-file-now" class= "file-upload" #fileInput [imageToDataUrl]="options" (imageSelected)="selected($event)"> -->
    <img [src]="defaulImg" *ngIf="defaulImg != null" />
  </div>`,
  styleUrls: [],
  encapsulation: ViewEncapsulation.None,
})
export class UploadFileModelComponent implements OnChanges {
  @Input() filter: any = '';
  @Input() inPutImagePath: any = null;
  defaulImg = null;
  @Output() output: EventEmitter<any> = new EventEmitter<any>();
  maxFileSize = 5242880;
  protected element: ElementRef;
  options: Options = {
    resize: {
      maxHeight: 570,
      maxWidth: 800,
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
