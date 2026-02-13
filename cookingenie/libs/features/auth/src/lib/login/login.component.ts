import { HttpParams } from '@angular/common/http';
import { Component, OnDestroy, OnInit, inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { IdentityParam, IdentityRememberMeParam, CG_REGEX, RoleTypes, MetaService, EMPTY_GUID, AuthService, SessionStorageService, loginWithVerificationCode } from '@cookingenie/utility';
import { Store } from "@ngrx/store";
import { initAuth } from '@cookingenie/data-store';
import { Location } from '@angular/common';
import { SpinnerService } from '@cookingenie/ui/spinner';
import { ActivatedRoute, Router } from '@angular/router';
import { Subject, takeUntil } from 'rxjs';
import { ToastrService } from '@cookingenie/toastr';

@Component({
  selector: 'cg-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
})
export class LoginComponent implements OnInit, OnDestroy {
  private location$ = inject(Location);
  public loginForm!: FormGroup;
  public showPassword = false;
  public isLoginWithCode = true;
  authQueryParam: any;
  private ngUnsubscribe$ = new Subject<void>();

  constructor(
    private fb: FormBuilder,
    private store$: Store,
    private spinnerService: SpinnerService,
    private _route: ActivatedRoute,
    private router: Router,
    private metaService: MetaService,
    private authService: AuthService,
    private sessionStorageService: SessionStorageService,
    private alertService: ToastrService,
  ) { }

  ngOnInit(): void {
    this._route.queryParams.subscribe(params => {
      this.authQueryParam = params['auth'];
    });
    this.initForm();
    this.metaService.createCanonicalURL();
    this.metaService.createAlternativeCanonicalURL();

    this.authService.getUserName().pipe(takeUntil(this.ngUnsubscribe$)).subscribe(res => {
      if (res) {
        this.control['email'].patchValue(res);
      }
    });
  }

  initForm(): void {
    this.loginForm = this.fb.group({
      email: ['', Validators.compose([Validators.required, Validators.pattern(CG_REGEX.emailOrPhone)])],
      password: [''],
      rememberMe: [true, '']
    });
    if (!this.isLoginWithCode) {
      this.loginForm.controls['password'].setValidators([Validators.required, Validators.minLength(4)]);
    }
  }
  goBack(): void {
    if (this.authQueryParam) {
      this.location$.back();
    } else {
      this.router.navigate(['/'])
    }
  }

  get control() {
    return this.loginForm.controls;
  }

  onSubmit(): void {
    this.loginForm.markAllAsTouched()
    if (this.loginForm.invalid) {
      return;
    } else {
      if (!this.isLoginWithCode) {
        this.onLogin(true);
      } else {
        if (!this.loginForm.value.email.match(CG_REGEX.email)) {
          this.generateOtp(this.loginForm.value.email, '');
        } else {
          this.generateOtp('', this.loginForm.value.email);
        }
      }
    }
  }

  onLogin(flagged?: boolean): void {
    const body = new HttpParams()
      .set('username', this.loginForm?.value.email)
      .set('password', this.loginForm?.value.password)
      .set('roleId', RoleTypes.Customer)
      .set('client_id', flagged ? IdentityParam.client_id : IdentityParam.client_verification_code)
      .set('grant_type', IdentityParam.grant_type)
      .set('scope', IdentityParam.scope)
      .set('client_secret', IdentityParam.client_secret);
    if (flagged) {
      this.store$.dispatch(initAuth({ params: body.toString() }));
      this.spinnerService.showSpinner();
    } else {
      this.sessionStorageService.saveData(loginWithVerificationCode, this.loginForm?.value.email);
    }
  }

  generateOtp(phone: string, email: string) {
    const payload = {
      phoneNumber: phone,
      email: email,
      id: EMPTY_GUID,
      isLogin: true,
      name: ''
    };
    this.authService.generateConfirmationCode(payload).pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe({
        next: (result) => {
          if (result && result.data) {
            this.onLogin(false);
            this.router.navigate(['/auth/verify'], { queryParams: { id: result.data } });
          }
        }, error: error => {
          this.alertService.error(error.message.message);
        }
      });
  }

  onChangeLoginType(): void {
    this.isLoginWithCode = !this.isLoginWithCode;
    setTimeout(() => {
      if (!this.isLoginWithCode) {
        this.loginForm.controls['password'].setValidators([Validators.required, Validators.minLength(4)]);
      }
    }, 0);
    setTimeout(() => {
      if (this.isLoginWithCode) {
        this.onSubmit();
      }
    }, 200);
  }

  ngOnDestroy(): void {
    this.authService.setUserName(null);
    this.ngUnsubscribe$.next();
    this.ngUnsubscribe$.complete();
  }
}
