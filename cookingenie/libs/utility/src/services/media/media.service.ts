/* eslint-disable @typescript-eslint/no-explicit-any */
import { Injectable } from '@angular/core';
import { HttpWrapperService, IHttpRequestOptions } from '../http-wrapper.service';
import { Observable } from 'rxjs';
import * as fileSaver from 'file-saver';

@Injectable({
  providedIn: 'root'
})
export class MediaService {

  constructor(
    private _httpWrapper: HttpWrapperService) {
  }
  private mediaApiBaseUrl = 'f/Media';
  downloadFile(result: any, filename: string): void {
    const fileNameSplit = filename.split('.');
    const extension = fileNameSplit[fileNameSplit.length - 1];
    let mimeType = '';
    if (extension == 'pdf') {
      mimeType = 'application/pdf'
    } else if (extension == 'csv') {
      mimeType = 'text/csv'
    } else if (extension == 'xlsx') {
      mimeType = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
    } else {
      mimeType = 'application/octet-stream'
    }
    const file = new File([result], filename, { type: mimeType });
    fileSaver.saveAs(file);
  }


  uploadFile(file: any) {
    const formData = new FormData();
    const url = "file/upload";
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    formData.append('file', file);
    options.body = formData;
    return this._httpWrapper.uploadApiGatWay(options);
  }

  uploadImages(file: any, observeProgress?: boolean): Observable<any> {
    const url = `${this.mediaApiBaseUrl}`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    const formData = new FormData();
    formData.append('fileToUpload', file);
    options.body = formData;
    if (observeProgress) {
      options.reportProgress = true;
      options.observe = 'events';
    }
    return this._httpWrapper.uploadApiGatWay(options);
  }

  uploadFeedbackFile(file: any) {
    const url = "file/uploadFeedbackFile";
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    const formData = new FormData();
    formData.append('file', file);
    options.body = formData;
    return this._httpWrapper.uploadApiGatWay(options);
  }


  uploadBase64Image(resizedImage: any) {
    const url = "file/UploadBase64Image";
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = resizedImage;
    return this._httpWrapper.uploadApiGatWay(options);
  }

  deleteTempFile(filename: string) {
    const url = "file/deleteTempFile/" + filename;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = filename;
    return this._httpWrapper.deleteFromApiGateWay(options)
  }
}
