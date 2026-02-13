import { Injectable } from "@angular/core";
import { Observable } from 'rxjs';
import { HttpWrapperService, IHttpRequestOptions } from "../http-wrapper.service";

@Injectable({
  providedIn: 'root'
})
export class FlyerService {

  constructor(
    private httpWrapper: HttpWrapperService) {
  }

  get() {
    const url = "Flyer";
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this.httpWrapper.getFromApiGateWay(options)
  }

  insertFlyer(name: any): Observable<any> {
    const url = `mp/Flyer/${name}`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this.httpWrapper.getFromApiGateWay(options);
  }
}
