import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpWrapperService, IHttpRequestOptions } from '../http-wrapper.service';

@Injectable({
  providedIn: 'root'
})
export class SurveyService {

  private userPublicBaseUrl = 'up/User';

  private avaliablityPublicBaseUrl = 'gp/Avaliablity';
  private geniePublicBaseUrl = 'gp/Genie';
  private customerPublicBaseUrl = 'up/Customer';
  public orderReviewPublicBaseUrl = "op/Review";
  public orderOpenBaseUrl = "op/Order";
  public couponBaseUrl =  "mp/Coupon";

  constructor(
    private httpWrapper: HttpWrapperService
  ) { }


  insertExitSurveyUserResponse(data: any) {
    const url = `${this.userPublicBaseUrl}/ExitSurvey`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this.httpWrapper.postFromApiGateWay(options)
  }
  requestAvailablity(data: any) {
    const url = `${this.avaliablityPublicBaseUrl}/requestAvailablity`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this.httpWrapper.postFromApiGateWay(options)
  }

  validateRequestDish(uniqueKey: any) {
    const url = `${this.customerPublicBaseUrl}/ValidateRequestDish/` + uniqueKey;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this.httpWrapper.getFromApiGateWay(options)
  }

  getCategoryList() {
    const url = `${this.geniePublicBaseUrl}/CategoryDropdownList`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this.httpWrapper.getFromApiGateWay(options)
  }

  saveRequestDish(data: any) {
    const url = `${this.customerPublicBaseUrl}/CreateDishRequest`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this.httpWrapper.postFromApiGateWay(options);
  }

  getOrderReview(orderid: any): Observable<any> {
    const url = `${this.orderReviewPublicBaseUrl}/${orderid}/CustomerOrderReview`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this.httpWrapper.getFromApiGateWay(options);
  }

  getOrderView(id: any): Observable<any> {
    const url = `${this.orderOpenBaseUrl}/${id}/Thankyou`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this.httpWrapper.getFromApiGateWay(options)
  }

  getExitCouponDiscount(email: string): Observable<any> {
    const url = `${this.couponBaseUrl}/SignUpCouponDetail?email=${email}`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this.httpWrapper.getFromApiGateWay(options)
  }

  insertCustomerReview(data: any): Observable<any> {
    const url = `${this.orderReviewPublicBaseUrl}/CustomerOrderReview`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this.httpWrapper.postFromApiGateWay(options);
  }

}
