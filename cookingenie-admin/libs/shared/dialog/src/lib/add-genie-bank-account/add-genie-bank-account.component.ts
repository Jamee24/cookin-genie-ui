import {
  AfterViewInit,
  Component,
  EventEmitter,
  Input,
  OnInit,
  Output,
} from '@angular/core';
import { Guid } from 'guid-typescript';
import { ToastrService } from 'ngx-toastr';
import { Subject, takeUntil } from 'rxjs';
import { SurveyService, Regexp, GenieService, InputNumberDirective } from '@cookingenie/utility';
import {
  IAddPaymentMethodModel,
  IPayoutDetails,
  IUserDetails,
} from '../../../../../utility/src/interfaces/genie-model';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NgxMaskDirective, NgxMaskPipe, provideNgxMask } from 'ngx-mask';

@Component({
  selector: 'app-add-genie-bank-account',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule, NgxMaskDirective, NgxMaskPipe, InputNumberDirective],
  providers: [provideNgxMask()],
  templateUrl: './add-genie-bank-account.component.html',
  styleUrls: ['./add-genie-bank-account.component.scss'],
})
export class AddGenieBankAccountComponent implements OnInit {
  @Output() emitCloseEvent = new EventEmitter();
  @Input() genieId: any;
  @Input() geniePayoutList = [];
  public obj = { apiCalled: false, isClose: false };
  public addPaymentModel = {} as IAddPaymentMethodModel;
  public ngUnsubscribe$ = new Subject();
  public isButtonDisabled = false;
  public hasFormVisible = false;
  public isBankAccount = true;
  public isVenmo = false;
  public isPayPal = false;
  public emailPattern = Regexp.email;
  public message = '';
  public genieName = '';
  accountType = 'savings';
  buttonText = 'Add';
  headingText = 'Add';
  public result: any;
  public phoneNo: any;
  validate: boolean;

  constructor(
    private genieService: GenieService,
    private surveyService: SurveyService,
    private alertService: ToastrService
  ) {
    this.addPaymentModel.payoutDetails = {} as IPayoutDetails;
    this.addPaymentModel.userDetails = {} as IUserDetails;
    this.addPaymentModel.userId = Guid.EMPTY;
    this.addPaymentModel.payoutDetails.payoutMethod = '';
    this.addPaymentModel.payoutDetails.phoneNo = '';
    this.addPaymentModel.payoutDetails.emailId = '';
    this.addPaymentModel.payoutDetails.achRoutingNumber = '';
    this.addPaymentModel.payoutDetails.achAccountNumber = '';
    this.addPaymentModel.payoutDetails.achAccountType = this.accountType;
    this.addPaymentModel.payoutDetails.isDefault = false;
    this.addPaymentModel.payoutDetails.bankName = '';
    this.addPaymentModel.userDetails.email = '';
    this.addPaymentModel.userDetails.phoneNumber = '';
    this.addPaymentModel.userDetails.countryCode = '';
    this.addPaymentModel.userDetails.firstName = '';
    this.addPaymentModel.userDetails.lastName = '';
    this.addPaymentModel.userDetails.userName = '';
  }

  ngOnInit(): void {
    if (this.genieId != Guid.EMPTY) {
      this.genieService.GetGenieDetail(this.genieId).subscribe((result) => {
        if (result) {
          this.addPaymentModel.userId = result?.data?.genieId;
          this.addPaymentModel.userDetails.firstName =
            result?.data?.genieUserDetailModel.firstName;
          this.addPaymentModel.userDetails.lastName =
            result?.data?.genieUserDetailModel.lastName;
          this.addPaymentModel.userDetails.email =
            result?.data?.genieUserDetailModel.email;
          this.addPaymentModel.userDetails.phoneNumber =
            result?.data?.genieUserDetailModel.phoneNumber;
          this.addPaymentModel.userDetails.countryCode = '1';
          this.addPaymentModel.userDetails.userName =
            result?.data?.genieUserDetailModel.firstName +
            '_' +
            result?.data?.genieUserDetailModel.lastName;
          this.genieName =
            result?.data?.genieUserDetailModel.firstName +
            ' ' +
            result?.data?.genieUserDetailModel.lastName;
        }
      });
    }
  }

  toggleBank(): void {
    this.isBankAccount = true;
    this.isVenmo = false;
    this.isPayPal = false;
    this.headingText = 'Add';
    this.buttonText = 'Add';
  }

  toggleVenmo(): void {
    this.isBankAccount = false;
    this.isVenmo = true;
    this.isPayPal = false;
    if (
      this.geniePayoutList.length > 0 &&
      this.geniePayoutList[0].sendDotV2Enble == true
    ) {
      var venmo = this.geniePayoutList.find((x) => x.payoutType == 'venmo');
      if (venmo != null) {
        this.addPaymentModel.payoutDetails.phoneNo = venmo.phone;
        this.addPaymentModel.payoutDetails.payoutMethod = venmo.payoutType;
        this.buttonText = 'Update';
        this.headingText = 'Update';
      } else {
        this.buttonText = 'Add';
        this.headingText = 'Add';
      }
    }
  }

  togglePayPal(): void {
    this.isBankAccount = false;
    this.isVenmo = false;
    this.isPayPal = true;
    if (
      this.geniePayoutList.length > 0 &&
      this.geniePayoutList[0].sendDotV2Enble == true
    ) {
      var venmo = this.geniePayoutList.find((x) => x.payoutType == 'paypal');
      if (venmo != null) {
        this.addPaymentModel.payoutDetails.emailId = venmo.email;
        this.addPaymentModel.payoutDetails.payoutMethod = venmo.payoutType;
        this.buttonText = 'Update';
        this.headingText = 'Update';
      } else {
        this.buttonText = 'Add';
        this.headingText = 'Add';
      }
    }
  }

  handleAccountType(type): void {
    if (type == 1) {
      this.accountType = 'savings';
    } else {
      this.accountType = 'checking';
    }

    this.addPaymentModel.payoutDetails.achAccountType = this.accountType;
  }

  closeComponent(): void {
    this.emitCloseEvent.emit(this.obj);
  }

  onSubmit(form): void {
    /* this.isButtonDisabled = false;*/
    if (form.valid) {
      if (this.buttonText == 'Please Wait') {
        return;
      }
      this.buttonText = 'Please Wait';
      if (this.isBankAccount) {
        this.addPaymentModel.payoutDetails.payoutMethod = 'ach';
        this.postAddPayoutMethod(this.addPaymentModel);
      }
      if (this.isVenmo) {
        this.addPaymentModel.payoutDetails.payoutMethod = 'venmo';
        this.phoneNo = this.addPaymentModel.payoutDetails.phoneNo;
        this.genieService
          .CheckVOIPNumber(this.phoneNo)
          .pipe(takeUntil(this.ngUnsubscribe$))
          .subscribe((res) => {
            this.result = res?.data?.isVoip;
            if (this.result) {
              form.controls['phoneNo'].setErrors({ mask: true });
              this.buttonText = 'Add';
            } else {
              this.buttonText = 'Please Wait';
              this.postAddPayoutMethod(this.addPaymentModel);
            }
            /*  this.isButtonDisabled = true;*/
          });
      }
      if (this.isPayPal) {
        this.addPaymentModel.payoutDetails.payoutMethod = 'paypal';
        this.postAddPayoutMethod(this.addPaymentModel);
      }
    }
  }

  postAddPayoutMethod(addPaymentmodel): void {
    this.surveyService
      .AddGeniePayoutMethod(addPaymentmodel)
      .subscribe((result) => {
        if (result.statusCode == 200) {
          this.message =
            'Bank Details for ' +
            this.genieName +
            ' has been updated successfully';
          this.alertService.success(this.message);
          this.buttonText = 'Add';
          this.closeComponent();
        } else {
          this.buttonText = 'Add';
        }
      });

    setTimeout(() => {
      this.buttonText = 'Add';
    }, 3000);
  }
}
