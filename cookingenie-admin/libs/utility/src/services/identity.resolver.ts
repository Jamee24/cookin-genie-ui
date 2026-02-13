import { Injectable } from '@angular/core';
import { TokenService } from './token.service';
import { WindowRef } from './window.client.service';
import { IdentityService } from './identity.service';

@Injectable()
export class IdentityResolver {

  constructor(
    private tokenService: TokenService,
    private identityService: IdentityService
  ) {}

  resolve() {
    if (WindowRef.identity != null) {
      return;
    } else {
      const identityModel = {
        AccessToken: this.tokenService.get(),
        RefreshToken: null,
        DeviceKey: null,
      };
      return this.identityService.get(identityModel);
    }
  }
}
