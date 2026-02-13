import { Injectable } from "@angular/core";
import { HttpWrapperService, IHttpRequestOptions } from "../http-wrapper.service";

@Injectable({ providedIn: 'root' })
export class CouponService {

  constructor(private httpWrapper: HttpWrapperService) { }

  validateCouponCode(data: any) {
    const url = `m/Coupon/validate`;
    const options: IHttpRequestOptions = { url: url };
    options.body = data;
    options.disableNotification = true;
    return this.httpWrapper.postFromApiGateWay(options);
  }
  validateAnomynousCouponCode(data: any) {
    const url = `mp/Coupon/validate`;
    const options: IHttpRequestOptions = { url: url };
    options.body = data;
    options.disableNotification = true;
    return this.httpWrapper.postFromApiGateWay(options);
  }

  insertcouponUtilizationDetail(data: any) {
    const url = "m/Coupon/SaveCouponUtilization";
    const options: IHttpRequestOptions = { url: url };
    options.body = data;
    options.disableNotification = true;
    return this.httpWrapper.postFromApiGateWay(options);
  }

  validateGiftCertificate(data: any) {
    const url = `m/GiftCertificate/${data}/Validate`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this.httpWrapper.getFromApiGateWay(options);
  }

}
export const DiscountTypes = [{ id: 1, value: "Discount" }, { id: 2, value: "Percentage" }];
export const ApplicationRuleType = [{ id: 1, value: "All" }, { id: 2, value: "Dish" }, { id: 3, value: "Genie" }];
