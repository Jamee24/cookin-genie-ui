import {
  Component,
  OnInit,
  OnChanges,
  SimpleChanges,
  Input,
  OnDestroy,
} from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import * as CryptoJS from 'crypto-js';
import { Subject, config } from 'rxjs';
import {
  EncryptKey,
  RoleTypes,
  ApplicationConstant,
} from '@cookingenie/utility';
import { TokenService } from '@cookingenie/utility';
import { takeUntil } from 'rxjs';
import { CommonModule } from '@angular/common';
import { UserAuthService } from '@cookingenie/utility';
import { BsDropdownModule } from 'ngx-bootstrap/dropdown';
import { MatMenuModule } from '@angular/material/menu';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterModule, BsDropdownModule, MatMenuModule],
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.scss'],
})
export class SidebarComponent implements OnInit, OnChanges, OnDestroy {
  @Input() identityDataModel: any;
  public userName = '';
  private encryptKey = EncryptKey;
  public indentityData: any;
  public permissionCollection = [];
  public roleTypes = RoleTypes;
  public hasPermissions = ApplicationConstant.GlobalPermissions;
  private ngUnsubscribe$ = new Subject();

  constructor(
    private router: Router,
    private readonly tokenService: TokenService,
    private userAuthService: UserAuthService,
  ) { }

  ngOnInit() {
    this.IsLoggedUserLoggedIn();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes) {
      if (this.identityDataModel) {
        if (
          this.identityDataModel.permissionList &&
          this.identityDataModel.permissionList.length > 0
        ) {
          this.permissionCollection = this.identityDataModel.permissionList;
        }
      }
    }
  }

  subIsActive(input) {
    const paths = Array.isArray(input) ? input : [input];
    return paths.some((path) => {
      return this.router.url.indexOf(path) === 0;
    });
  }

  IsLoggedUserLoggedIn(): void {
    if (this.tokenService.exists()) {
      let data = JSON.parse(this.tokenService.getLoggedInDetail());
      this.userName = CryptoJS.AES.decrypt(
        data.fullName,
        this.encryptKey
      ).toString(CryptoJS.enc.Utf8);
    }
  }

  logout(): void {
    this.userAuthService
      .logout()
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((result) => {
        this.router.navigate(['/login']);
      });
    this.tokenService.setExpiry();
    localStorage.removeItem('profileActiveTabs');

  }
  manageGenie() {
    // COMMENT BECAUSE OF MAXIMUM CALL STACK CALLED - 09-02-2024
    // this.genieService.updatemanageGenieListData
    //   .pipe(takeUntil(this.ngUnsubscribe$))
    //   .subscribe((data) => {
    //     if (data) {
    //       data.reload = true;
    //       data.search = '';
    //       this.genieService.updatemanageGenieListSubject.next(data);
    //     }
    //   });
    this.router.navigate(['/genie/list/2']);
  }

  checkPermission(permission): boolean {
    if (
      this.identityDataModel &&
      this.identityDataModel.roleId === this.roleTypes.SubAdmin
    ) {
      return this.permissionCollection.some((x: any) => {
        return x.id === permission;
      });
    } else {
      return true;
    }
  }

  ngOnDestroy(): void {
    this.ngUnsubscribe$.next(true);
    this.ngUnsubscribe$.complete();
  }
}
