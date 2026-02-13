/* eslint-disable @typescript-eslint/no-explicit-any */
import { Injectable } from '@angular/core';
import { CookieService } from 'ngx-cookie-service';
import { TokenName, LoggedUser, UserAvatar, lsCoupon, lsReferral, RememberMe, RefreshTokenName } from '../config/constants';
import { LocalStorageService } from './storage/local-storage.service';

@Injectable({
  providedIn: 'root'
})
export class TokenService {

  private token = TokenName;
  private LoggedUser = LoggedUser;
  private UserAvatar = UserAvatar;
  private coupon = lsCoupon;
  private Referral = lsReferral;
  expiredDate: any;
  //public expireTokenSubject = new BehaviorSubject(null);

  constructor(
    private cookieService: CookieService,
    private localStorageService: LocalStorageService
  ) { }

  clear() {
    // localStorage.removeItem(this.token);
    this.localStorageService.removeData(this.token);
  }
  setFogetExpiryLink() {
    this.expiredDate = new Date();
    this.expiredDate.setTime(this.expiredDate.getTime() + (15) * 60000);
    this.cookieService.set("ForgetExpiry", "ForgetExpiryLink", this.expiredDate);
  }
  setReviewFogetExpiryLink(path: any) {
    this.expiredDate = new Date();
    this.expiredDate.setTime(this.expiredDate.getTime() + (15) * 60000);
    this.cookieService.set("ReviewFogetExpiryLink", path, this.expiredDate);
  }
  getForgetLinkExpiry(): string {
    return this.cookieService.get("ForgetExpiry");
  }
  getReviewForgetLinkExpiry(): string {
    return this.cookieService.get("ReviewFogetExpiryLink");
  }
  exists() {
    const value = this.get()
    return value != null && value != '';
  }

  clearAll() {
    // localStorage.clear();
    this.localStorageService.clearData();
  }

  get(): string {
    // return localStorage.getItem(this.token) as string;
    return this.localStorageService.getDataWithoutEncrypt(this.token) as string;
  }
  getRefreshToken(): string {
    // return localStorage.getItem("RefreshToken") as string;
    return this.localStorageService.getDataWithoutEncrypt("RefreshToken") as string;
  }

  set(token: string, refreshToken: string, rememberMe: boolean) {
    // localStorage.setItem(this.token, token);
    // localStorage.setItem(RememberMe, String(true));
    // localStorage.setItem(RefreshTokenName, refreshToken);
    this.localStorageService.saveDataWithoutEncrypt(this.token, token);
    this.localStorageService.saveDataWithoutEncrypt(RememberMe, String(true));
    this.localStorageService.saveDataWithoutEncrypt(RefreshTokenName, refreshToken);
  }

  getRefreshHelper() {
    return this.cookieService.get("_%^34");
  }

  setRefreshHelper() {
    const date = new Date();
    date.setTime(date.getTime() + (460 * 60 * 1000));
    this.cookieService.set("_%^34", "RefreshHelper", date, "/");
  }
  setExpiry() {
    // localStorage.removeItem(this.UserAvatar);
    // localStorage.removeItem(this.token);
    // localStorage.removeItem(this.LoggedUser);
    // localStorage.removeItem(RefreshTokenName);
    // localStorage.removeItem(RememberMe);
    this.localStorageService.removeData(this.UserAvatar);
    this.localStorageService.removeData(this.token);
    this.localStorageService.removeData(this.LoggedUser);
    this.localStorageService.removeData(RefreshTokenName);
    this.localStorageService.removeData(RememberMe);
    this.localStorageService.removeData('CG_UserAvatar');
  }
  SetLoggedInDetail(data: any) {
    // localStorage.setItem(this.LoggedUser, JSON.stringify(data));
    this.localStorageService.saveData(this.LoggedUser, JSON.stringify(data))
  }
  SetUserAvatar(data: any) {
    // localStorage.setItem(this.UserAvatar, data);
    this.localStorageService.saveData(this.UserAvatar, JSON.stringify(data));
  }
  GetUserAvatar(): string {
    // return localStorage.getItem(this.UserAvatar) as string;
    return this.localStorageService.getData(this.UserAvatar) as string;
  }
  saveUserAvatar(data: string) {
    this.localStorageService.saveDataWithoutEncrypt('CG_UserAvatar', JSON.stringify(data));
  }
  ClearLoggedInDetail() {
    // localStorage.removeItem(this.LoggedUser);
    // localStorage.removeItem(this.UserAvatar);
    this.localStorageService.removeData(this.LoggedUser);
    this.localStorageService.removeData(this.UserAvatar);
  }
  getLoggedInDetail(): string {
    // return localStorage.getItem(this.LoggedUser) as string;
    return this.localStorageService.getData(this.LoggedUser) as string;
  }
  getUserId() {
    const value = this.getLoggedInDetail()
    if (value) {
      return JSON.parse(value).userId;
    }
    return '';
  }
  getLoggedInExists() {
    const value = this.getLoggedInDetail()
    return !!value;
  }
  getLocalStorageByKey(keyValue: any) {
    // return localStorage.getItem(keyValue);
    return this.localStorageService.getData(keyValue) as string;

  }

  setReferralCode(val: any) {
    this.expiredDate = new Date();
    this.expiredDate.setTime(this.expiredDate.getTime() + 30 * 24 * 60 * 60 * 1000)
    this.cookieService.set(this.Referral, val, this.expiredDate, "/");
  }
  getReferralFromCookies() {
    return this.cookieService.get(this.Referral);
  }
  removeReferralCookies() {
    this.cookieService.delete(this.Referral, "/");
  }
  setCoupon(path: any) {
    this.expiredDate = new Date();
    this.expiredDate.setTime(this.expiredDate.getTime() + 30 * 24 * 60 * 60 * 1000)
    this.cookieService.set(this.coupon, JSON.stringify(path), this.expiredDate, "/");
  }
  getCouponFromCookies() {
    return this.cookieService.get(this.coupon);
  }
  removeCouponFromCookies() {
    this.cookieService.delete(lsCoupon, '/');
  }

  setSearchParameter(zipCode?: string, address?: any, availableDate?: any) {
    if (zipCode)
      // localStorage.setItem("zipCode", zipCode);
      this.localStorageService.saveData("zipCode", zipCode);
    if (address)
      // localStorage.setItem("searchAddress", address);
      this.localStorageService.saveData("searchAddress", address)
  }
}
