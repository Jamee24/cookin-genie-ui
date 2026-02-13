/* eslint-disable @typescript-eslint/no-explicit-any */
import { Injectable } from '@angular/core';
import { HttpWrapperService, IHttpRequestOptions } from './http-wrapper.service';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { EMPTY_GUID, EncryptKey } from '../config/constants';
import * as CryptoJS from 'crypto-js';
import { TokenService } from './token.service';
import { AddToCartItem, AddToCartResponse, ApplyCouponResponse, BookSlotPayload, Cart, CouponPayload, ValidateOrderResponse } from '../interfaces/cart.interface';
import { ApiResponse } from '../interfaces/api-response.type';
import { IpInfo } from '../interfaces/ip-info.interface';
import { IDietary } from '../interfaces/dietary.interface';
import { CreateOrderPayload } from '../interfaces/orders.interface';
import { LocalStorageService } from './storage/local-storage.service';

@Injectable({
  providedIn: 'root',
})
export class CartService {
  public userName = '';
  public userPhone = '';
  public userEmail = '';
  public userId = EMPTY_GUID;

  private ipInfoUrl = 'https://ipinfo.io/?token=49d0b811517cec';
  public orderOpenBaseUrl = 'op/Order';
  public orderPrivateBaseUrl = 'o/Order';
  private cartPublicApiPath = 'op/Cart';
  private cartPrivateApiPath = 'o/Cart';
  private addToCartURL = 'addtocart';
  private viewCartURL = 'View';
  private swapGenieURL = 'Swap';
  private cartItemURL = 'cartItem';
  private updateItemInstructionURL = 'Instruction/update';
  private cartAddressURL = 'CardAddress';
  private cartServiceStyleURL = 'UpdateCartServiceStyle';
  private cartDietaryURL = 'setCartDietary';
  private applyCouponURL = 'payment/calculations';
  private bookCartSlotURL = 'BookScheduleSlot';
  private scheduleEndPoint = "gp/Schedule";

  constructor(
    private httpWrapper: HttpWrapperService,
    private http: HttpClient,
    private tokenService: TokenService,
    private localStorageService: LocalStorageService
  ) {}

  getCart(cartId: string): Observable<Cart> {
    const url = `${this.cartPublicApiPath}/${this.viewCartURL}/${cartId}`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this.httpWrapper
      .getFromApiGateWay(options)
      .pipe(map((response: ApiResponse<Cart>) => response.data as Cart));
  }

  getLoggedInDetail() {
    if (this.tokenService.getLoggedInExists()) {
      const details = this.tokenService.getLoggedInDetail();
      if (details) {
        const userDetail = JSON.parse(details);
        if (userDetail != null && userDetail != '' && userDetail != undefined) {
          this.userName = CryptoJS.AES.decrypt(
            userDetail?.fullName,
            EncryptKey
          ).toString(CryptoJS.enc.Utf8);
          this.userEmail = CryptoJS.AES.decrypt(
            userDetail?.email,
            EncryptKey
          ).toString(CryptoJS.enc.Utf8);
          this.userPhone = CryptoJS.AES.decrypt(
            userDetail?.phone,
            EncryptKey
          ).toString(CryptoJS.enc.Utf8);
          this.userId = CryptoJS.AES.decrypt(
            userDetail?.userId,
            EncryptKey
          ).toString(CryptoJS.enc.Utf8);
        }
      }
    }
  }

  getIpInfo(): Observable<IpInfo> {
    return this.http.get<IpInfo>(this.ipInfoUrl);
  }

  addToCart(data: AddToCartItem): Observable<AddToCartResponse> {
    const url = `${this.cartPublicApiPath}/${this.addToCartURL}`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this.httpWrapper
      .postFromApiGateWay(options)
      .pipe(
        map(
          (response: ApiResponse<AddToCartResponse>) =>
            response.data as AddToCartResponse
        )
      );
  }

  swapGenie(data: AddToCartItem): Observable<string> {
    const url = `${this.cartPublicApiPath}/${this.swapGenieURL}`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this.httpWrapper
      .postFromApiGateWay(options)
      .pipe(
        map(
          (response: ApiResponse<string>) =>
            (response.data || '') as string
        )
      );
  }

  deleteCartItem(itemId: string): Observable<boolean> {
    const url = `${this.cartPublicApiPath}/${this.cartItemURL}/${itemId}/DeleteItem`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this.httpWrapper
      .deleteFromApiGateWay(options)
      .pipe(map((response: ApiResponse<boolean>) => response.data as boolean));
  }

  updateCartItem(
    itemId: string,
    portion: number,
    price: number,
    itemType: number
  ): Observable<boolean> {
    const url = `${this.cartPublicApiPath}/${this.cartItemURL}/${itemId}/portionSize/${portion}/price/${price}/${itemType}`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this.httpWrapper
      .putFromApiGateWay(options)
      .pipe(map((response: ApiResponse<boolean>) => response.data as boolean));
  }

  updateCartItemInstruction(
    id: string,
    menuItemId: string,
    instructionNote: string,
    isCombo = false
  ): Observable<boolean> {
    const url = `${this.cartPublicApiPath}/${this.updateItemInstructionURL}`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    if (isCombo) {
      options.body = {
        comboList: [{
          cartItemId: id,
          dishId: menuItemId,
          instruction: instructionNote
        }]
      }
    } else {
      options.body = {
        cartItemEdit: [{
          id,
          menuItemId,
          instructionNote
        }]
      }
    }

    return this.httpWrapper
      .putFromApiGateWay(options)
      .pipe(map((response: ApiResponse<boolean>) => response.data as boolean));
  }

  updateCartAddress(
    cartId: string,
    addressId: string,
    address: string,
    instruction: string,
    addressType : string
  ): Observable<string> {
    const url = `${this.cartPublicApiPath}/${this.cartAddressURL}`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = {
      cartId,
      cookingAddressId: addressId,
      cookingAddress: address,
      instruction,
      addressType
    }
    return this.httpWrapper
      .putFromApiGateWay(options)
      .pipe(map((response: ApiResponse<string>) => response.data as string));
  }

  updateCartServiceStyle(
    cartId: string,
    serviceStyleId: string,
    servicePortion: number,
    servicePrice: number
  ): Observable<boolean> {
    const url = `${this.cartPublicApiPath}/${this.cartServiceStyleURL}`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = {
      cartId,
      serviceStyleId,
      servicePortion,
      servicePrice
    }
    return this.httpWrapper
      .postFromApiGateWay(options)
      .pipe(map((response: ApiResponse<boolean>) => response.data as boolean));
  }

  updateCartDietaryChoices(
    cartId: string,
    dietary: IDietary[]
  ): Observable<boolean> {
    const url = `${this.cartPublicApiPath}/${this.cartDietaryURL}/${cartId}`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = dietary;
    return this.httpWrapper
      .postFromApiGateWay(options)
      .pipe(map((response: ApiResponse<boolean>) => response.data as boolean));
  }

  applyCoupon(
    payload: CouponPayload
  ): Observable<ApplyCouponResponse> {
    const url = `${this.cartPrivateApiPath}/${this.applyCouponURL}`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = payload;
    return this.httpWrapper
      .postFromApiGateWay(options)
      .pipe(map((response: ApiResponse<ApplyCouponResponse>) => response.data as ApplyCouponResponse));
  }

  bookCartSlot(
    payload: BookSlotPayload
  ): Observable<number> {
    const url = `${this.cartPublicApiPath}/${this.bookCartSlotURL}`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = payload;
    return this.httpWrapper
      .putFromApiGateWay(options)
      .pipe(map((response: ApiResponse<number>) => response.data as number));
  }

  placeOrder(
    payload: CreateOrderPayload
  ): Observable<string> {
    const url = `${this.orderPrivateBaseUrl}`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = payload;
    return this.httpWrapper
      .postFromApiGateWay(options)
      .pipe(map((response: ApiResponse<string>) => response.data as string));
  }
  validateTimeSlot(data: any): Observable<ValidateOrderResponse> {
    const url = `${this.scheduleEndPoint}/Validate`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this.httpWrapper.postFromApiGateWay(options)
    .pipe(map((response: ApiResponse<ValidateOrderResponse>) => response.data as ValidateOrderResponse));
  }
}
