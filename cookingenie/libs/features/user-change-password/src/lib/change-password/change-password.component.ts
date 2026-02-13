import { Component, OnDestroy, OnInit } from '@angular/core';
import { AbstractControlOptions, FormBuilder, FormControlOptions, FormGroup, Validators } from '@angular/forms';
import { ToastrService } from '@cookingenie/toastr';
import { EncryptKey, MustMatch, CG_REGEX, TokenService, UserService } from '@cookingenie/utility';
import { Subject, takeUntil } from 'rxjs';
import * as CryptoJS from 'crypto-js';

@Component({
  selector: 'cg-change-password',
  templateUrl: './change-password.component.html',
  styleUrls: ['./change-password.component.scss'],
})
export class ChangePasswordComponent implements OnInit, OnDestroy {

  public changePasswordForm!: FormGroup;
  public showPassword = [false, false, false];
  public currentUserId = '';
  public isSubmitted = false;
  private ngUnsubscribe$ = new Subject();

  constructor(
    private fb: FormBuilder,
    private tokenService: TokenService,
    private userService: UserService,
    private alertservice: ToastrService,
  ) { }

  ngOnInit(): void {
    this.initForm();
  }

  initForm(): void {
    this.changePasswordForm = this.fb.group({
      currentPassword: ['', [Validators.required, Validators.minLength(8)]],
      newPassword: ['', [Validators.required, Validators.minLength(8), Validators.maxLength(12), Validators.pattern(CG_REGEX.password)]],
      confirmPassword: ['', [Validators.required, Validators.minLength(8)]],
    }, {
      validator: MustMatch('newPassword', 'confirmPassword')
    } as FormControlOptions)
  }

  get control() {
    return this.changePasswordForm.controls;
  }

  onSubmit(): void {
    this.isSubmitted = true;
    this.changePasswordForm.markAllAsTouched();
    if (this.changePasswordForm.invalid) {
      this.isSubmitted = false;
      return;
    } else {
      if (this.tokenService.exists()) {
        const details = this.tokenService.getLoggedInDetail();
        if (details) {
          const data = JSON.parse(details);
          this.currentUserId = data?.userId;
        }
      }
      if (this.changePasswordForm.value.currentPassword != null) {
        const model = {
          currentPassword: this.changePasswordForm.value.currentPassword,
          userId: this.currentUserId
        };
        this.userService.validateCurrentPassword(model)
          .pipe(takeUntil(this.ngUnsubscribe$))
          .subscribe((result) => {
            if (!result.data.isSuccess) {
              this.alertservice.error('Invalid current password.');
              this.isSubmitted = false;
              return result.data;
            } else {
              this.changepassword();
            }
          });
      }
    }
  }

  changepassword(): void {
    if (this.tokenService.exists()) {
      const details = this.tokenService.getLoggedInDetail();
      if (details) {
        const data = JSON.parse(details);
        this.currentUserId = data?.userId;
      }
    }
     if (this.changePasswordForm.value.currentPassword === this.changePasswordForm.value.newPassword) {
    this.alertservice.error('New password cannot be the same as the current password.');
    this.isSubmitted = false;
  }
    const model = {
      password: this.changePasswordForm.value.newPassword,
      userId: this.currentUserId
    };
    this.userService.changePassword(model).subscribe((result) => {
      this.alertservice.success('Password updated successfully.');
      this.changePasswordForm.reset();
      this.isSubmitted = false;
    });
  }

  ngOnDestroy(): void {
    this.ngUnsubscribe$.next(true);
    this.ngUnsubscribe$.complete();
  }

}
