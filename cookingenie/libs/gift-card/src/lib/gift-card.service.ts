import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, map } from 'rxjs';
import { ApiResponse, HttpWrapperService, IHttpRequestOptions } from '@cookingenie/utility';
import { environment } from '@env/environment';
import { GiftCard, GiftCardPayload, GiftCategory, PopularGiftCard } from './gift-card.model';


@Injectable({
  providedIn: 'root',
})
export class GiftCardService {

  private giftCardBaseURL = 'mp/GiftCertificate';
  private giftCardListURL = 'GiftTemplateList';
  private popularGiftCardURL = 'popular/giftcard/list';
  private giftCardDetailURL = 'giftcard';

  constructor(
    private _http: HttpClient,
    private httpWrapper: HttpWrapperService
  ) {}

  getGiftTemplate(giftPayLoad:GiftCardPayload): Observable<any> {
    const url = `${environment.apiGateWayUrl}${this.giftCardBaseURL}/${this.giftCardListURL}`;
    return this._http.post(url ,giftPayLoad);
  }

  getGiftCards(payload: GiftCardPayload): Observable<GiftCategory[]> {
    const url = `${this.giftCardBaseURL}/${this.giftCardListURL}`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = payload;
    return this.httpWrapper.postFromApiGateWay(options).pipe(
      map((res: ApiResponse<any>) => (res ? res.data.giftCategoryViewModel : []) as GiftCategory[])
    )
  }

  getPopularGiftCards(): Observable<PopularGiftCard[]> {
    const url = `${this.giftCardBaseURL}/${this.popularGiftCardURL}`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this.httpWrapper.getFromApiGateWay(options).pipe(
      map((res: ApiResponse<PopularGiftCard>) => (res ? res.data : []) as PopularGiftCard[])
    )
  }

  getGiftCard(id: string): Observable<GiftCard> {
    const url = `${this.giftCardBaseURL}/${this.giftCardDetailURL}/${id}`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this.httpWrapper.getFromApiGateWay(options).pipe(
      map((res: ApiResponse<GiftCard>) => (res ? res.data : null) as GiftCard)
    )
  }
}
