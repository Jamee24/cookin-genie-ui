import { Router, RouterModule } from '@angular/router';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AdminAuthService, DecryptKey, EncryptKey, IdentityParam, Regexp, RoleTypes, TokenService, WindowRef } from '@cookingenie/utility';
import { Subject, takeUntil } from 'rxjs';
import { ToastrService } from 'ngx-toastr';
import { environment as env } from '@env/environment';
import { HttpParams } from '@angular/common/http';

@Component({
  selector: 'cg-auth',
  standalone: true,
  imports: [CommonModule, RouterModule, ReactiveFormsModule, FormsModule],
  templateUrl: './auth.component.html',
  styleUrl: './auth.component.scss',
})
export class AuthComponent implements OnInit, OnDestroy {
  currentYear: number;
  adminLoginForm!: FormGroup;
  passHideShow = 'password';
  submitted = false;
  roleTypes = RoleTypes;
  encryptKey = EncryptKey;
  decryptKey = DecryptKey;
  public ngUnsubscribe$ = new Subject();
  public buildVersion: any = null;

  constructor(
    private fb: FormBuilder,
    private adminAuthService: AdminAuthService,
    private router: Router,
    private tokenService: TokenService,
    private alertService: ToastrService
  ) {
    this.currentYear = new Date().getFullYear();
    this.buildVersion = env.buildeVersion;
  }

  ngOnInit(): void {
    if (this.tokenService.exists()) {
      this.setLoginForm();
      this.router.navigate(['/dashboard']);
    } else {
      this.setLoginForm();
    }
  }

  setLoginForm(): void {
    this.adminLoginForm = this.fb.group({
      email: ['', [Validators.required, Validators.pattern(Regexp.email)]],
      password: ['', [Validators.required, Validators.minLength(4)]],
    });
  }

  // tslint:disable-next-line: typedef
  get f() {
    return this.adminLoginForm.controls;
  }

  onSubmit(): void {
    this.submitted = true;
    if (this.adminLoginForm.invalid) {
      return;
    } else {
      this.login();
    }
  }

  initialize(auth: any): void {
    if (!auth) {
      return;
    } else {
      const identityModel = {
        AccessToken: auth,
        RefreshToken: null,
        DeviceKey: null,
      };
      this.adminAuthService
        .identity(identityModel)
        .pipe(takeUntil(this.ngUnsubscribe$))
        .subscribe((iden) => {
          this.SetLoggedInDetail(iden);
          if (iden.data.roleId == this.roleTypes.Admin) {
            if (this.adminAuthService.redirectUrl) {
              this.router.navigate([this.adminAuthService.redirectUrl]);
              this.adminAuthService.redirectUrl = '';
            } else {
              this.router.navigate(['/dashboard']);
            }
          }
          if (iden.data.roleId == this.roleTypes.SubAdmin) {
            if (this.adminAuthService.redirectUrl) {
              this.router.navigate([this.adminAuthService.redirectUrl]);
              this.adminAuthService.redirectUrl = '';
            } else {
              const route = iden.data.permissionList[0].state;
              this.router.navigate([route]);
            }
          }
        });
    }
  }

  SetLoggedInDetail(data: any): void {
    const obj = {
      fullName: CryptoJS.AES.encrypt(
        data.data.fullName.trim(),
        this.encryptKey
      ).toString(),
      userId: CryptoJS.AES.encrypt(
        data.data.userId.toString(),
        this.encryptKey
      ).toString(),
      roleName: CryptoJS.AES.encrypt(
        data.data.roleName,
        this.encryptKey
      ).toString(),
    };
    this.tokenService.SetLoggedInDetail(obj);
    WindowRef.identity = data.data;
  }

  myPassword(pType: boolean): void {
    this.passHideShow = pType ? 'text' : 'password';
  }

  login() {
    const body = new HttpParams()
      .set('username', this.adminLoginForm.value.email)
      .set('password', this.adminLoginForm.value.password)
      .set('roleId', '1')
      .set('client_id', IdentityParam.client_id)
      .set('grant_type', IdentityParam.grant_type)
      .set('scope', IdentityParam.scope)
      .set('client_secret', IdentityParam.client_secret);
    this.adminAuthService.postAuth(env.authPath, body).subscribe(
      (result) => {
        this.tokenService.set(result.access_token);
        this.initialize(result.access_token);
        this.alertService.success('Logged-In successfully!');
      },
      (error) => {
        this.alertService.error(error.error.error_description);
      }
    );
  }

  ngOnDestroy(): void {
    this.ngUnsubscribe$.next(true);
    this.ngUnsubscribe$.complete();
  }
}
