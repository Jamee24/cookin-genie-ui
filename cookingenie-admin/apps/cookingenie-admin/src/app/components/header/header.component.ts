// import { Component, OnInit, Output, EventEmitter } from '@angular/core';
// import { TokenService } from '../../../shared/service/token.service';
// import {
//   RoleTypes,
//   EncryptKey,
//   DecryptKey,
// } from '@cookingenie/utility';
// import * as CryptoJS from 'crypto-js';
// import { AdminAuthService } from '../../service/admin-auth.service';
// import { Router } from '@angular/router';
// import { CommonModule } from '@angular/common';
// @Component({
//   selector: 'app-header',
//   standalone: true,
//   imports: [CommonModule],
//   templateUrl: './header.component.html',
//   styleUrls: ['./header.component.scss'],
// })
// export class HeaderComponent implements OnInit {
//   @Output('aSideBar') _aSideBar: EventEmitter<boolean> =
//     new EventEmitter<boolean>();
//   encryptKey = EncryptKey;
//   userName: string;

//   constructor(
//     private adminAuthService: AdminAuthService,
//     private readonly tokenService: TokenService,
//     private router: Router
//   ) {}

//   ngOnInit() {
//     this.IsLoggedUserLoggedIn();
//   }

//   IsLoggedUserLoggedIn(): void {
//     if (this.tokenService.exists()) {
//       let data = JSON.parse(this.tokenService.getLoggedInDetail());
//       this.userName = CryptoJS.AES.decrypt(
//         data.fullName,
//         this.encryptKey
//       ).toString(CryptoJS.enc.Utf8);
//     }
//   }

//   setAsidebar(): void {
//     this._aSideBar.emit();
//   }

//   logout(): void {
//     const model = {
//       Guid: '',
//     };
//     this.adminAuthService.logout(model).subscribe((result) => {
//       if (result.data) {
//         this.tokenService.setExpiry();
//         localStorage.removeItem('profileActiveTabs');
//         this.router.navigate(['/login']);
//       }
//     });
//   }
// }
