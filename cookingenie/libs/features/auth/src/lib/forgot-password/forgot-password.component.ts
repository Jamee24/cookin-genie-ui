import { Component, OnDestroy, OnInit, inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Subject, takeUntil } from 'rxjs';
import { ToastrService } from '@cookingenie/toastr';
import { AuthService, CG_REGEX } from '@cookingenie/utility';
import {Location} from '@angular/common';

@Component({
  selector: 'cg-forgot-password',
  templateUrl: './forgot-password.component.html',
  styleUrls: ['./forgot-password.component.scss'],
})
export class ForgotPasswordComponent implements OnInit, OnDestroy {
  private location$ = inject(Location);
  public forgotPasswordForm!: FormGroup;
  public disableButton = false;
  public emailSent = false;
  private ngUnsubscribe$ = new Subject<void>();

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private alertService: ToastrService
  ) { }

  ngOnInit(): void {
    this.initForm();
  }

  initForm(): void {
    this.forgotPasswordForm = this.fb.group({
      email: ['', Validators.compose([Validators.required, Validators.pattern(CG_REGEX.emailOrPhone)])]
    });
  }
  goBack(): void {
    this.location$.back();
  }

  get control() {
    return this.forgotPasswordForm.controls;
  }

  onSubmit(): void {
    this.forgotPasswordForm.markAllAsTouched();
    if (this.forgotPasswordForm.invalid) {
      return;
    } else {
      this.disableButton = true;
      this.onForgotPassword();
    }
  }

  onForgotPassword(): void {
    const model = {
      userName: this.forgotPasswordForm.value.email
    };
    this.authService.forgetPassword(model)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe(res => {
        if (res && res.data === '') {
          // SUCCESS ALERT
          this.emailSent = true;
        } else {
          // EMPTY ERROR
          this.alertService.error(res.data);
          this.disableButton = false;
        }
      });
  }

  resendAgain(): void {
    this.forgotPasswordForm.markAllAsTouched()
    if (this.forgotPasswordForm.invalid) {
      return;
    } else {
      this.onForgotPassword();
    }
  }

  ngOnDestroy(): void {
    this.ngUnsubscribe$.next();
    this.ngUnsubscribe$.complete();
  }
}
