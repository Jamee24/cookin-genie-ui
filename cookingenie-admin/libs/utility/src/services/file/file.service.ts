import {
  HttpWrapperService,
  IHttpRequestOptions,
} from '../http-wrapper.service';
import { Injectable } from '@angular/core';
import * as fileSaver from 'file-saver';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Media {
  constructor(private _httpWrapper: HttpWrapperService) { }

  downloadFile(result: any, filename: string): void {
    const fileNameSplit = filename.split('.');
    const extension = fileNameSplit[fileNameSplit.length - 1];
    let mimeType = '';
    if (extension == 'pdf') {
      mimeType = 'application/pdf';
    } else if (extension == 'csv') {
      mimeType = 'text/csv';
    } else if (extension == 'xlsx') {
      mimeType =
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';
    } else {
      mimeType = 'application/octet-stream';
    }
    const file = new File([result], filename, { type: mimeType });
    fileSaver.saveAs(file);
  }

  uploadFile(file: any) {
    const formData = new FormData();
    const url = 'file/upload';
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    formData.append('file', file);
    options.body = formData;
    return this._httpWrapper.upload(options);
  }
  uploadFeedbackFile(file: any) {
    const url = 'file/uploadFeedbackFile';
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    const formData = new FormData();
    formData.append('file', file);
    options.body = formData;
    return this._httpWrapper.upload(options);
  }

  uploadImages(file: any) {
    const url = 'f/Media';
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    const formData = new FormData();
    formData.append('fileToUpload', file);
    options.body = formData;
    return this._httpWrapper.uploadApiGatWay(options);
  }

  getImage(imageType: any, imageId: any): Observable<any> {
    const url = 'f/Media/' + imageType + '/' + imageId;
    const options: IHttpRequestOptions = { url: url, responseType: 'blob' };
    options.disableNotification = true;
    return this._httpWrapper.getFileFromApiGateWay(options);
  }

  uploadBase64Image(resizedImage: any) {
    const url = 'file/UploadBase64Image';
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = resizedImage;
    return this._httpWrapper.upload(options);
  }

  deleteTempFile(filename: string) {
    const url = 'file/deleteTempFile/' + filename;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = filename;
    return this._httpWrapper.delete(options);
  }
  getFileUrl(data: any): Observable<any> {
    const url = 'f/Media/fileurl';
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.postFromApiGateWay(options);
  }
}
