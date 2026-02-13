import { Component, OnDestroy, OnInit, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService, IdentityParam, LocalStorageService, RoleTypes, SessionStorageService, loginWithVerificationCode } from '@cookingenie/utility';
import { Store } from '@ngrx/store';
import { SignUp, initAuth } from '@cookingenie/data-store';
import { NIL as NIL_UUID } from 'uuid';
import { ToastrService } from '@cookingenie/toastr';
import { Subject, takeUntil } from 'rxjs';
import { SpinnerService } from '@cookingenie/ui/spinner';
import { HttpParams } from '@angular/common/http';

@Component({
  selector: 'cg-otp-verification',
  templateUrl: './otp-verification.component.html',
  styleUrls: ['./otp-verification.component.scss'],
})
export class OtpVerificationComponent implements OnInit, OnDestroy {

  private activatedRoute = inject(ActivatedRoute);
  public otpValue = '';
  public isOtpInvalid = false;

  public phoneNumber = '';
  public completePhoneNumber = '';
  public completeEmail='';
  public name = '';
  public deliveredBy = 'Sent via link';
  public ReferralRequest = {
    Name: '',
    Phone: '',
    Email: '',
    ReferralCode: '',
    DeliveryBy: '',
    Flag: true,
    IsAnonymous: false
  }
  public expiredOTP = '';
  public buttonDisabled = false;
  public isLogin = false;
  public loginCodeId = '';
  public display = '02:00';
  private ngUnsubscribe$ = new Subject();

  constructor(
    private store$: Store,
    private router: Router,
    private authService: AuthService,
    private alertService: ToastrService,
    private localStorageService: LocalStorageService,
    private sessionStorageService: SessionStorageService,
    private spinnerService: SpinnerService,
  ) {
  }

  ngOnInit(): void {
    this.timer();
    this.loginCodeId = this.activatedRoute.snapshot.queryParams['id'];
    if (this.loginCodeId) {
      this.isLogin = true;
    } else {
      this.get();
    }
  }

  get() {
    const singupStorage = this.localStorageService.getDataWithoutEncrypt('usersignup') || null;
    if (singupStorage) {
      const userdate = JSON.parse(singupStorage ? singupStorage : "");
      this.phoneNumber = userdate.mobileNumber.substr(userdate.mobileNumber.length - 4);
      this.completePhoneNumber = userdate.mobileNumber;
      this.name = userdate.name.firstName;
      this.completeEmail = userdate.email;
    } else {
      this.router.navigate(['/auth/register'])
    }
  }

  onOtpInputValueChange(value: any): void {
    if (value.isValid) {
      this.otpValue = value.value;
    }
  }

  onOtpConfirmation(): void {
    this.expiredOTP = '';
    this.buttonDisabled = true;
    if (!this.otpValue && this.otpValue.length < 4) {
      this.isOtpInvalid = true;
      this.buttonDisabled = false;
    } else {
      this.isOtpInvalid = false;
      const codeId = JSON.parse(this.localStorageService.getDataWithoutEncrypt('OtpValidate') as string);
      const model = {
        CodeGeneratedId: this.isLogin ? this.loginCodeId : codeId,
        ConfirmationCode: this.otpValue
      };
      this.authService.validateConfirmationCode(model)
        .pipe(takeUntil(this.ngUnsubscribe$))
        .subscribe({
          next: result => {
            if (result?.data) {
              if (!result.data.isApproved) {
                this.expiredOTP = "Your code has been expired. Please resend verification code.";
                this.buttonDisabled = true;
              } else if (this.isLogin) {
                this.onLoggedIn(result.data.otp)
              } else {
                this.onSignup();
              }
            } else {
              this.alertService.error("Invalid verification code.");
              this.buttonDisabled = false;
            }
          }, error: () => {
            this.alertService.error("Invalid verification code.");
            this.buttonDisabled = false;
          }
        });
    }
  }

  onLoggedIn(otp: number): void {
    const loginData = this.sessionStorageService.getData(loginWithVerificationCode) as string;
    const body = new HttpParams()
      .set('username', loginData)
      .set('password', otp)
      .set('roleId', RoleTypes.Customer)
      .set('client_id', IdentityParam.client_verification_code)
      .set('grant_type', IdentityParam.grant_type)
      .set('scope', IdentityParam.scope)
      .set('client_secret', IdentityParam.client_secret);
    this.store$.dispatch(initAuth({ params: body.toString() }));
    this.spinnerService.showSpinner();
  }

  onSignup() {
    const signupData = this.localStorageService.getDataWithoutEncrypt('usersignup') as string;
    const user = JSON.parse(signupData ? signupData : "");
    if (user.referralCode) {
      if (sessionStorage.getItem('referralSource')) {
        if (sessionStorage.getItem('referralSource') == 'whatsup') {
          this.deliveredBy = 'Sent by Whatsup';
        } else if (sessionStorage.getItem('referralSource') == 'facebook') {
          this.deliveredBy = 'Sent by Facebook';
        } else if (sessionStorage.getItem('referralSource') == 'twitter') {
          this.deliveredBy = 'Sent by Twitter';
        } else if (sessionStorage.getItem('referralSource') == 'instagram') {
          this.deliveredBy = 'Sent by Instagram';
        } else {
          const temp = JSON.stringify(sessionStorage.getItem('referralSource'));
          this.deliveredBy = temp;
        }
      }
      this.ReferralRequest.DeliveryBy = this.deliveredBy;
      this.ReferralRequest.Email = user.email;
      this.ReferralRequest.Name = user.name.firstName;
      this.ReferralRequest.Phone = user.mobileNumber;
      this.ReferralRequest.ReferralCode = user.referralCode;
      this.ReferralRequest.Flag = true;
      this.ReferralRequest.IsAnonymous = false;
    }
    const registerModel = {
      FirstName: user.name.firstName,
      LastName: user.name.lastName,
      Email: user.email,
      PhoneNumber: user.mobileNumber,
      Password: user.password,
      RoleId: RoleTypes.Customer,
      UserId: NIL_UUID,
      IsNew: true,
      ReferralCode: user.referralCode,
      ReferralRequest: user.referralCode ? this.ReferralRequest : null
    };
    this.spinnerService.showSpinner();
    this.store$.dispatch(SignUp({ params: registerModel }));
  }

  resendCode() {
    const model = {
      PhoneNumber: this.completePhoneNumber,
      Email:this.completeEmail,
      Id: JSON.parse(this.localStorageService.getDataWithoutEncrypt('OtpValidate') as string),
      Name : this.name
    };
    this.display = '02:00';
    this.authService.generateConfirmationCode(model)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((result: any) => {
        if (result) {
          this.alertService.success("Verification code has been sent again, Please check");
          this.buttonDisabled = false;
          this.otpValue = '';
          this.timer();
        }
      })
  }

  timer() {
    const minute = 2;
    let seconds = minute * 60;
    let textSec = '0';
    let statSec = 60;
    const prefix = minute < 10 ? '0' : '';
    const interval = setInterval(() => {
      seconds--;
      if (statSec != 0) {
        statSec--;
      } else { statSec = 59; }
      if (statSec < 10) {
        textSec = '0' + statSec;
      } else {
        textSec = statSec.toString();
      }
      this.display = `${prefix}${Math.floor(seconds / 60)}:${textSec}`;
      if (seconds === 0) {
        clearInterval(interval);
        this.display = '';
      }
    }, 1000);
  }

  goBackToLoginPage(): void {
    const loginData = this.sessionStorageService.getData(loginWithVerificationCode) as string;
    this.authService.setUserName(loginData);
    this.router.navigate(['/auth/login'], { queryParams: { auth: 1 } });
  }

  ngOnDestroy(): void {
    this.sessionStorageService.removeData(loginWithVerificationCode);
    this.ngUnsubscribe$.next(true);
    this.ngUnsubscribe$.complete();
  }
}
