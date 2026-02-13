import { Injectable } from '@angular/core';
import { HttpWrapperService, IHttpRequestOptions } from '@cookingenie/utility';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class HomeService {

  constructor(
    private httpWrapper: HttpWrapperService
  ) { }

  GetWonderfulChefs(data: any): Observable<any> {
    const url = "gp/Genie/wonderful/chefs";
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this.httpWrapper.postFromApiGateWay(options);
  }

  GetCuisinesList(data: any): Observable<any> {
    const url = "gp/Cuisine/CuisineList";
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this.httpWrapper.postFromApiGateWay(options);
  }

  GenerateCustomerAppLink(data:any){
    const url = "ip/Account/GenerateLink";
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this.httpWrapper.postFromApiGateWay(options);
  }
}
