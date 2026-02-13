import {
  HttpWrapperService,
  IHttpRequestOptions,
} from '../http-wrapper.service';
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { GenieOrderReview, PostOrderReview, PublishReview } from '../../interfaces/review.interface';

@Injectable({
  providedIn: 'root',
})
export class ReviewService {
  private reviewBaseUrl = 'o/Review';
  public ReviewPublishUnPublishBS = new BehaviorSubject<any>(null);

  private orderReviewListBS = new BehaviorSubject<any>(null);
  orderReviewListViewData = this.orderReviewListBS.asObservable();

  private orderReviewChartBS = new BehaviorSubject<any>(null);
  orderReviewChartObsrNext = this.orderReviewChartBS.asObservable();

  constructor(
    private _httpWrapper: HttpWrapperService,
  ) {}

  getOrderReview(id: string) {
    const url = 'payment/review/' + id;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.get(options);
  }

  getItemReview(id: string) {
    const url = 'menuItem/review/' + id;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.get(options);
  }

  postOrderReview(data: any): Observable<any> {
    const url = 'payment/review';
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.post(options);
  }

  postItemReview(data: any): Observable<any> {
    const url = 'menuItem/review';
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.post(options);
  }

  get(data: any): Observable<any> {
    const url = 'review/reviewList';
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.post(options);
  }

  getReviewGraphData(genieId: any): Observable<any> {
    const url = 'review/graph/' + genieId;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.get(options);
  }
  publish(id: any): Observable<any> {
    const url = 'review/order/' + id + '/publish';
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.get(options);
  }
  getOrderReviews(orderId: any): Observable<any> {
    const url = 'review/orderReview/' + orderId;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.get(options);
  }

  insertReviewByAdmin(data: any): Observable<any> {
    const url = 'review/InsertReview';
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.post(options);
  }

  getReviewList(data: any): Observable<any> {
    const url = `${this.reviewBaseUrl}/list/reviews`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.postFromApiGateWay(options);
  }

  saveReview(data: any): Observable<any> {
    const url = `${this.reviewBaseUrl}/save/review`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.postFromApiGateWay(options);
  }

  getReviewsGraphData(genieId: any): Observable<any> {
    const url = `${this.reviewBaseUrl}/${genieId}/review-graph`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.getFromApiGateWay(options);
  }

  UpdateOrderIsPublished(orderId: any): Observable<any> {
    const url = `${this.reviewBaseUrl}/${orderId}/publish`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.putFromApiGateWay(options);
  }

  PublishOrderReview(data:PublishReview){
    const url='op/Review/isPublished';
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.putFromApiGateWay(options);
  }

  getOrderReviewDetail(orderId: any): Observable<any> {
    const url = `${this.reviewBaseUrl}/${orderId}/order-review`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.getFromApiGateWay(options);
  }

  setOrderReviewChartBSData(genieId: any) {
    this.getReviewsGraphData(genieId).subscribe((result) => {
      this.orderReviewChartBS.next(result);
    });
  }

  setOrderReviewBSData(genieId: any) {
    this.getReviewList(genieId).subscribe((result) => {
      this.orderReviewListBS.next(result);
    });
  }

  getAdminOrderReview(orderId: string): Observable<any> {
    const url = 'o/Review/order/' + orderId + '/admin';
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.getFromApiGateWay(options);
  }

  saveOrderReview(data: PostOrderReview): Observable<PostOrderReview> {
    const url = 'o/Review/order/admin';
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.postFromApiGateWay(options);
  }

  getGenieOrderReview(orderId: string): Observable<any> {
    const url = 'o/Review/master/questions/' + orderId;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.getFromApiGateWay(options);
  }

  saveGenieOrderReview(orderId: string,data: GenieOrderReview): Observable<any> {
    const url = 'o/Review/order/genie/'+ orderId;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.postFromApiGateWay(options);
  }
}
