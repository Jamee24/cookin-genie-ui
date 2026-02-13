import { BehaviorSubject, Observable } from 'rxjs';
import { Injectable } from '@angular/core';
import {
  HttpWrapperService,
  IHttpRequestOptions,
} from '../http-wrapper.service';
import { PaymentService } from './payment.service';

@Injectable({
  providedIn: 'root',
})
export class AddInstructionService {
  aICloseSubject: BehaviorSubject<boolean> = new BehaviorSubject<boolean>(
    false
  );
  aiClose = this.aICloseSubject.asObservable();

  aIdataSubject: BehaviorSubject<any> = new BehaviorSubject<any>(null);
  aiData = this.aIdataSubject.asObservable();

  OrderData: BehaviorSubject<any> = new BehaviorSubject<any>(null);
  OrderDataObserv = this.OrderData.asObservable();

  constructor(
    private _httpWrapper: HttpWrapperService,
    private paymentService: PaymentService
  ) {}

  closeBar(bool: boolean) {
    this.aICloseSubject.next(bool);
  }

  get() {
    const url = 'order';
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.get(options);
  }

  cancelOrder(orderId: string): Observable<any> {
    const url = 'order/cancel/' + orderId;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.get(options);
  }

  orderDataFun() {
    this.get().subscribe((result) => {
      if (result) {
        this.OrderData.next(result);
      }
    });
  }

  CancelSub(orderId: string) {
    this.cancelOrder(orderId).subscribe((result) => {
      if (result) {
        this.OrderData.next(result);
        this.paymentService.GetOrderDetailView(orderId);
      }
    });
  }
  addInstFun(basketHeaderId: string) {
    const url = 'Basket/Instructions/' + basketHeaderId;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.get(options);
  }
  aiDataFun(aId: string) {
    this.addInstFun(aId).subscribe((result) => {
      if (result) {
        this.aIdataSubject.next(result);
      }
    });
  }

  updateInstructions(data: any): Observable<any> {
    const url = 'Basket/updateInstruction';
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.put(options);
  }
}
