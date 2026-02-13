import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

import { Observable, catchError, finalize, of, switchMap } from 'rxjs';

import { ToastrService } from '@cookingenie/toastr'
import { ButtonModule } from '@cookingenie/button';
import { IconsComponent } from '@cookingenie/icons';
import { SpinnerService } from '@cookingenie/ui/spinner';
import { ContactUsCardComponent } from '@cookingenie/card';
import { EMPTY_GUID, IReferModel, IReferralAmount, IReferralCode, ReferralService } from '@cookingenie/utility';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'cg-guest-referral',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    IconsComponent,
    ContactUsCardComponent,
    ButtonModule,
    RouterModule
  ],
  templateUrl: './guest-referral.component.html',
  styleUrls: ['./guest-referral.component.scss'],
})
export class GuestReferralComponent implements OnInit {
  isProcessing = false;
  referralAmount: IReferralAmount = {
    existingCustomer: 0,
    referralCustomer: 0
  };
  referralForm: FormGroup = new FormGroup({
    userId: new FormControl(''),
    isAnonymous: new FormControl(true),
    deliveryBy: new FormControl(''),
    communication: new FormControl('', [Validators.required, Validators.email]),
    referralCode: new FormControl(''),
    referrarEmail: new FormControl('', [Validators.required, Validators.email]),
    requestedOn: new FormControl(''),
  });

  constructor(
    private referralService: ReferralService,
    private spinnerService: SpinnerService,
    private toasterService: ToastrService
  ) {}

  ngOnInit(): void {
    this.referralService.getReferralAmountPublic().subscribe({
      next: rAmount => {
        this.referralAmount = rAmount;
      }
    });
  }

  handleSumbit(value: IReferModel): void {
    if (!value.referrarEmail || !value.communication) {
      return
    }

    this.isProcessing = true;
    this.spinnerService.showSpinner();
    this.generateReferralCode(value.referrarEmail).pipe(
      switchMap((data) => {
        if (data?.referralCode) {
          const payload = { ...value };
          payload.referralCode = data.referralCode;
          payload.isAnonymous = true;
          payload.deliveryBy = 'Sent by Email';
          payload.userId = EMPTY_GUID;
          payload.requestedOn = new Date().toISOString();
          return this.referralService.postReferralRequestPublic(payload)
            .pipe(
              catchError(() => of(null))
            );
        }
        return of(null);
      }),
      catchError(() => of(null)),
      finalize(() => {
        this.isProcessing = false;
        this.spinnerService.hideSpinner();
      })
    ).subscribe({
      next: data => {
        if (data === null) {
          this.toasterService.error('You cannot invite yourself');
        }
        else if (data?.success) {
          this.toasterService.success(data.message);
          this.referralForm.reset();
        } else {
          this.toasterService.error('Something went wrong. Please try again later.');
        }
      }
    });
  }

  generateReferralCode(email: string): Observable<IReferralCode> {
    return this.referralService.postGenerateReferralCodePublic({email});
  }

  get referrarEmailCtrl() {
    return this.referralForm?.get('referrarEmail');
  }

  get referralEmailCtrl() {
    return this.referralForm?.get('communication');
  }
}
