import { Component, OnDestroy, OnInit, inject } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { TokenService, CG_REGEX, MustMatch, RoleTypes, SlideUpDownAnimation, AuthService, LocalStorageService } from '@cookingenie/utility';
import { Subject, debounceTime, distinctUntilChanged, takeUntil } from 'rxjs';
import { NIL as NIL_UUID } from 'uuid';
import {Location} from '@angular/common';
import { SpinnerService } from '@cookingenie/ui/spinner';
import { ToastrService } from '@cookingenie/toastr';

@Component({
  selector: 'cg-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.scss'],
  animations: [SlideUpDownAnimation]
})
export class RegisterComponent implements OnInit, OnDestroy {
  private location$ = inject(Location);
  public registerForm!: FormGroup;
  public showPassword = [false, false];
  public isReferralCode = false;
  public deliveredBy = 'Sent via link';
  public referralData: any;
  public redirectToPage: any;
  private ngUnsubscribe$ = new Subject<void>();

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private activatedRoute: ActivatedRoute,
    private authService: AuthService,
    private tokenService: TokenService,
    private localStorageService: LocalStorageService,
    private spinnerService: SpinnerService,
    private _alterService: ToastrService
  ) {
    // if (this.registerForm) {
    // }
  }

  ngOnInit(): void {
    this.initForm();

    this.registerForm?.controls['mobileNumber'].valueChanges.pipe(
      debounceTime(700),
      distinctUntilChanged()
    ).subscribe((phoneNumber) => {
      if (phoneNumber.length >= 10) { 
        this.onCheckPhoneUnique();
      }
    });
    this.registerForm?.controls['email'].valueChanges.pipe(
      debounceTime(700),
      distinctUntilChanged()
    ).subscribe((email) => {
      if (this.isValidEmail(email)) {
        this.onCheckEmailExist();
      }
    });
  }

  isValidEmail(email: string): boolean {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailPattern.test(email);
  }
  
  initForm(): void {
    this.registerForm = this.fb.group({
      name: this.fb.group({
        firstName: ['', [Validators.required, Validators.minLength(2), Validators.pattern('[a-zA-Z]+')]],
        lastName: [''],
      }),
      email: ['', [Validators.required, Validators.email]],
      mobileNumber: ['', [Validators.required, Validators.minLength(10)]],
      password: ['', [Validators.required, Validators.minLength(8), Validators.maxLength(12), Validators.pattern(CG_REGEX.password)]],
      confirmPassword: ['', [Validators.required]],
      roleId: ['3'],
      referralCode: [this.tokenService.getReferralFromCookies() ? this.tokenService.getReferralFromCookies() : null],
    }, {
      validator: MustMatch('password', 'confirmPassword')
    });
    if (this.isReferralCode) {
      this.registerForm.get('referralCode')?.setValidators([Validators.required]);
      this.registerForm.get('referralCode')?.updateValueAndValidity();
    }
  }
  goBack(): void {
    this.location$.back();
  }
  get control() {
    return this.registerForm.controls;
  }
  get namecontrol() {
    return (this.registerForm.get('name') as FormGroup).controls;
  }
  onSubmit(): void {
    this.registerForm.markAllAsTouched();
    if (this.registerForm.invalid) {
      return;
    } else {
      this.onRegister();
    }
  }

  onRegister(): void {
    this.spinnerService.showSpinner();
    if (this.registerForm.value.referralCode) {
      this.validateReferralCode();
    } else {
      this.generateOtp();
    }
  }

  validateReferralCode(): void {
    if (this.registerForm.value.referralCode) {
      if (sessionStorage.getItem('referralSource')) {
        if (sessionStorage.getItem('referralSource') == 'whatsup') {
          this.deliveredBy = 'Sent by Whatsup';
        } else if (sessionStorage.getItem('referralSource') == 'facebook') {
          this.deliveredBy = 'Sent by Facebook';
        } else if (sessionStorage.getItem('referralSource') == 'twitter') {
          this.deliveredBy = 'Sent by Twitter';
        } else if (sessionStorage.getItem('referralSource') == 'instagram') {
          this.deliveredBy = 'Sent by Instagram';
        }
      }
      const referralCodeModel = {
        Name: this.registerForm.value.name.firstName,
        Phone: this.registerForm.value.mobileNumber,
        Email: this.registerForm.value.email,
        ReferralCode: this.registerForm.value.referralCode,
        DeliveryBy: this.deliveredBy,
        Flag: false,
        IsAnonymous: false
      }
      this.authService.validateReferralCode(referralCodeModel)
        .pipe(takeUntil(this.ngUnsubscribe$))
        .subscribe((referral: any) => {
          if (referral.data.referralId != NIL_UUID) {
            if (!sessionStorage.getItem('referralSource')) {
              sessionStorage.setItem('referralSource', 'Sent via link');;
            }
            this.generateOtp();
          } else {
            this.spinnerService.hideSpinner();
            this._alterService.error(referral.data.status);
          }
        });
    }
  }

  generateOtp() {
    const model = {
      PhoneNumber: this.registerForm.value.mobileNumber,
      Email:this.registerForm.value.email,
      Id: NIL_UUID,
      isLogin: false,
      name: this.registerForm.value.name.firstName
      // RoleId: RoleTypes.Customer
    };
    this.authService.generateConfirmationCode(model)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((result: { data: string; }) => {
        this.spinnerService.hideSpinner();
        if (result.data) {
          // localStorage.setItem("OtpValidate", result.data);
          this.localStorageService.saveDataWithoutEncrypt("OtpValidate", JSON.stringify(result.data));
          const singupStorage = JSON.parse(JSON.stringify(this.registerForm.value));
          // localStorage.setItem('usersignup', JSON.stringify(singupStorage));
          this.localStorageService.saveDataWithoutEncrypt("usersignup", JSON.stringify(singupStorage));
          this.router.navigate(['/auth/verify']);
          if (!this.referralData) {
            this.router.navigate(['/auth/verify']);
          } else {
           
          }
        }
      });
  }

  onCheckPhoneUnique(): void {
    this.authService.CheckVOIPNumber(this.registerForm.value.mobileNumber)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((res) => {
        if (res.data && res.data.isVoip) {
          // this.isNumberVOIP = res.isVoip;
          this.control['mobileNumber'].setErrors({ notAllowed: true });
        } else {
          const payload = {
            phoneNumber: this.registerForm.value.mobileNumber,
            userId: null,
            roleId: RoleTypes.Customer
          }
          this.authService.phoneExists(payload)
            .pipe(takeUntil(this.ngUnsubscribe$))
            .subscribe((res: { data: any }) => {
              if (res && res.data) {
                // this.isPhoneNumberExist = true;
                this.control['mobileNumber'].setErrors({ alreadyExist: true });
                this.registerForm.updateValueAndValidity();
              }
            });
        }
      });
  }

  onCheckEmailExist(): void {
    if (this.registerForm.value.email != '') {
      const payload = {
        email: this.registerForm.value.email,
        userId: null,
        roleId: RoleTypes.Customer
      }
      this.authService.emailExists(payload)
        .pipe(takeUntil(this.ngUnsubscribe$))
        .subscribe((res: { data: any; }) => {
          if (res && res.data) {
            this.control['email'].setErrors({ alreadyExist: true });
            this.registerForm.updateValueAndValidity();
          }
        });
    }
  }

  onChangeRerralCode(): void {
    this.isReferralCode = !this.isReferralCode;
    if (this.isReferralCode) {
      this.registerForm.get('referralCode')?.setValidators([Validators.required]);
    } else {
      this.registerForm.get('referralCode')?.clearValidators();
    }

    this.registerForm.get('referralCode')?.updateValueAndValidity();
  }


  ngOnDestroy(): void {
    this.ngUnsubscribe$.next();
    this.ngUnsubscribe$.complete();
  }
}
