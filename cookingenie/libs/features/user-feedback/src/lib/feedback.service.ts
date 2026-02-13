import { Injectable } from "@angular/core";
import { HttpWrapperService, IHttpRequestOptions } from "@cookingenie/utility";
import { Observable } from 'rxjs';
@Injectable({
  providedIn: 'root'
})
export class FeedBackService {

  constructor(private httpWrapper: HttpWrapperService) {}

  CustomerFeedback(userid: any): Observable<any> {
    const url = 'op/Review/MyProfile/Feedback';
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = userid;
    return this.httpWrapper.postFromApiGateWay(options);
  }

}
