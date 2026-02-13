import { Injectable } from '@angular/core';
import { CookieService } from 'ngx-cookie-service';
import { LoggedUser, TokenName, UserAvatar } from '../config/global.config';

@Injectable({
  providedIn: 'root',
})
export class TokenService {
  private token = TokenName;
  private LoggedUser = LoggedUser;
  private UserAvatar = UserAvatar;
  expiredDate: any;

  constructor(private _cookieService: CookieService) {}

  clear() {
    localStorage.removeItem(this.token);
  }
  setFogetExpiryLink() {
    this.expiredDate = new Date();
    this.expiredDate.setTime(this.expiredDate.getTime() + 15 * 60000);
    this._cookieService.set(
      'ForgetExpiry',
      'ForgetExpiryLink',
      this.expiredDate
    );
  }
  getForgetLinkExpiry(): string {
    return this._cookieService.get('ForgetExpiry');
  }
  exists() {
    const value = this.get();
    return value != null && value != '';
  }
  clearAll() {
    localStorage.clear();
  }

  get(): string {
    return localStorage.getItem(this.token) || '';
  }

  set(token: string) {
    this.expiredDate = new Date();
    localStorage.setItem(this.token, token);
  }

  setExpiry() {
    localStorage.removeItem(this.UserAvatar);
    localStorage.removeItem(this.token);
    localStorage.removeItem(this.LoggedUser);
  }

  SetLoggedInDetail(data: any) {
    localStorage.setItem(this.LoggedUser, JSON.stringify(data));
  }
  SetUserAvatar(data: any) {
    localStorage.setItem(this.UserAvatar, data);
  }

  GetUserAvatar(): string {
    return localStorage.getItem(this.UserAvatar) || '';
  }

  ClearLoggedInDetail() {
    localStorage.removeItem(this.LoggedUser);
    localStorage.removeItem(this.UserAvatar);
  }
  getLoggedInDetail(): string {
    return localStorage.getItem(this.LoggedUser) || '';
  }

  getLoggedInExists() {
    const value = this.getLoggedInDetail();
    return value != null && value != '';
  }
}
