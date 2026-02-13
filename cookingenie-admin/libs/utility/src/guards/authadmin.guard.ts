import { WindowRef } from '@cookingenie/utility';
import { Injectable } from '@angular/core';
import {
  ActivatedRouteSnapshot,
  Router,
  RouterStateSnapshot,
  UrlTree,
} from '@angular/router';
import { Observable } from 'rxjs';
import { TokenService } from '../services/token.service';
import {
  EncryptKey,
  RoleGuardTypes,
  RoleTypes,
} from '../config/global.config';
import * as CryptoJS from 'crypto-js';
import { AdminAuthService } from '../services/auth/admin-auth.service';

@Injectable({
  providedIn: 'root',
})
export class AuthadminGuard {
  encryptKey = EncryptKey;
  roleGuardTypes = RoleGuardTypes;
  roleTypes = RoleTypes;
  constructor(
    private tokenService: TokenService,
    private router: Router,
    private adminAuthService: AdminAuthService
  ) {}

  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot
  ):
    | Observable<boolean | UrlTree>
    | Promise<boolean | UrlTree>
    | boolean
    | UrlTree {
    if (this.tokenService.exists()) {
      const data = JSON.parse(this.tokenService.getLoggedInDetail());
      if (
        CryptoJS.AES.decrypt(data.roleName, this.encryptKey).toString(
          CryptoJS.enc.Utf8
        ) == this.roleGuardTypes.Admin ||
        CryptoJS.AES.decrypt(data.roleName, this.encryptKey).toString(
          CryptoJS.enc.Utf8
        ) == this.roleGuardTypes.SubAdmin
      ) {
        if (WindowRef.identity != null) {
          return true;
        }
        return new Promise((resolve) => {
          const identityModel = {
            AccessToken: this.tokenService.get(),
            RefreshToken: null,
            DeviceKey: null,
          };
          this.adminAuthService.identity(identityModel).subscribe((iden) => {
            this.SetLoggedInDetail(iden.data);
            if (WindowRef.identity) {
              resolve(true);
            }
          });
        });
      } else {
        this.adminAuthService.redirectUrl = state.url;
        this.router.navigate(['/login']);
        return false;
      }
    } else {
      this.adminAuthService.redirectUrl = state.url;
      this.router.navigate(['/login']);
      return false;
    }
  }

  SetLoggedInDetail(data: any): void {
    const obj = {
      fullName: CryptoJS.AES.encrypt(
        data.fullName.trim(),
        this.encryptKey
      ).toString(),
      userId: CryptoJS.AES.encrypt(
        data.userId.toString(),
        this.encryptKey
      ).toString(),
      roleName: CryptoJS.AES.encrypt(data.roleName, this.encryptKey).toString(),
    };
    this.tokenService.SetLoggedInDetail(obj);
    WindowRef.identity = data;
  }
}
