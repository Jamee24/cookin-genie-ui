import { ActivatedRoute, Router } from '@angular/router';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthService, EncryptKey, MustMatch, CG_REGEX, TokenService } from '@cookingenie/utility';
import { Subject } from 'rxjs';
import { NIL as NIL_UUID } from 'uuid';
import * as CryptoJS from 'crypto-js';
import { ToastrService } from '@cookingenie/toastr';

@Component({
  selector: 'cg-reset-password',
  templateUrl: './reset-password.component.html',
  styleUrls: ['./reset-password.component.scss'],
})
export class ResetPasswordComponent implements OnInit, OnDestroy {

  public resetPasswordForm!: FormGroup;
  public showPassword = [false, false];
  public token = '';
  public validLink = true;
  public userId = NIL_UUID;
  public passwordResetSuccessfully = false;
  private ngUnsubscribe$ = new Subject<void>();

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private activatedRoute: ActivatedRoute,
    private authService: AuthService,
    private tokenService: TokenService,
    private alertService: ToastrService,
  ) {
    this.activatedRoute.params.subscribe((param: any) => {
      this.token = param['id'];
    });
  }

  ngOnInit(): void {
    this.initForm();
    this.validateTokenExpiration();
  }

  initForm(): void {
    this.resetPasswordForm = this.fb.group({
      password: ['', [Validators.required, Validators.minLength(8), Validators.maxLength(12), Validators.pattern(CG_REGEX.password)]],
      confirmPassword: ['', [Validators.required, Validators.minLength(8)]],
    }, {
      validator: MustMatch('password', 'confirmPassword')
    });
  }

  get control() {
    return this.resetPasswordForm.controls;
  }

  onSubmit(): void {
    this.resetPasswordForm.markAllAsTouched();
    if (this.resetPasswordForm.invalid) {
      return;
    } else {
      this.resetPassword();
    }
  }

  validateTokenExpiration(): void {
    const model = {
      ResetToken: this.token
    };
    this.authService.validateforgetPasswordToken(model)
      .subscribe((result: any) => {
        if (result.data) {
          if (!result.data.isExpired) {
            this.validLink = true;
            this.userId = result.data.id;
          } else {
            this.validLink = false;
          }
        } else {
          this.validLink = false;
        }
      });
  }

  resetPassword(): void {
    const model = {
      UserId: this.userId,
      Password: this.resetPasswordForm.value.password
    };
    this.authService.changePassword(model).subscribe({
      next: res => {
        if (res.data) {
          if (this.tokenService.getForgetLinkExpiry()) {
            this.router.navigate(['checkout'], { queryParams: { val: CryptoJS.AES.encrypt(this.router.url, EncryptKey).toString() } });
          } else if (this.tokenService.getReviewForgetLinkExpiry()) {
            this.router.navigateByUrl(this.tokenService.getReviewForgetLinkExpiry());
          } else {
            this.alertService.success('Your password has been successfully changed.');
            this.router.navigate(['/auth/login']);
            this.passwordResetSuccessfully = true;
          }
        } else {
          this.alertService.info(res.message.message);
          // this.continueTextButton = 'Submit';
          // this.clicked = false;
          return;
        }
      }, error: error => {
        this.alertService.error(error?.message?.message);
      }
    });
  }

  ngOnDestroy(): void {
    this.ngUnsubscribe$.next();
    this.ngUnsubscribe$.complete();
  }
}
