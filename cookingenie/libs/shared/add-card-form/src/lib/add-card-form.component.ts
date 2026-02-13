/* eslint-disable @typescript-eslint/no-explicit-any */
import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { IconsComponent } from '@cookingenie/icons';
import { CalendarComponent } from '@cookingenie/calendar';
import { BillingCard, FadeInAnimation, InputNumberDirective, expiryDatePatternValidator } from '@cookingenie/utility';
import { NgxMaskDirective, NgxMaskPipe, provideNgxMask } from 'ngx-mask';
import { ButtonModule } from '@cookingenie/button';
import { format, setMonth, setYear } from 'date-fns';
import { ToastrService } from '@cookingenie/toastr';
@Component({
  selector: 'cg-add-card-form',
  standalone: true,
  imports: [
    CommonModule,
    IconsComponent,
    ReactiveFormsModule,
    FormsModule,
    ButtonModule,
    CalendarComponent,
    NgxMaskDirective,
    NgxMaskPipe,
    InputNumberDirective,
  ],
  providers: [provideNgxMask()],
  animations: [FadeInAnimation],
  templateUrl: './add-card-form.component.html',
  styleUrls: ['./add-card-form.component.scss'],
})
export class AddCardFormComponent implements OnInit {
  @Output() emitFormData = new EventEmitter();
  @Output() cardVisibledata = new EventEmitter();
  @Input() focusedInput = 0;
  @Input() hideSubmitButton = false;
  @Input() formTitle = 'Add card';
  @Input() editCardData = {} as BillingCard;
  @Input() isEditCard = false;

  public addCardform!: FormGroup;
  public isCalendarDropdownVisible = false;
  public isGuestDropdownVisible = false;
  public cardExpiration = '';

  expiryMonth = new FormControl;
  expiryYear = new FormControl;
  public expDate = '';
  public minDate?: Date;
  public maxDate?: Date;
  editNumberPlaceHolder: any;
  public cardMaskedNumber = '';

  constructor(private fb: FormBuilder, private alertService: ToastrService) { }

  ngOnInit() {
    this.initForm();
  }

  initForm() {
    this.addCardform = this.fb.group({
      name: ['', [Validators.required, Validators.pattern('^[a-zA-Z ]+$')]],
      cardNumber: ['', [Validators.required]],
      expiry: ['', [Validators.required, expiryDatePatternValidator()]],
      cvv: ['', [Validators.required]],
      expMonth: [''],
      expYear: [''],
      addressZipCode:['',[Validators.pattern(/^\d{5}$/)]]
    });
    if (this.isEditCard) {
      this.setCardDetail();
    }
  }

  setCardDetail(): void {
    const newDateMonth = setMonth(new Date(), (Number(this.editCardData.expMonth) - 1))
    const month = format(new Date(newDateMonth), "MM");
    const newDateYear = setYear(new Date(), Number(this.editCardData.expYear))
    const year = format(new Date(newDateYear), "yy");
    this.addCardform.patchValue({
      cardNumber: this.editCardData.number,
      name: this.editCardData.cardName,
      //expiry: new Date(moment().month(this.cardDetail.expMonth - 1).year(this.cardDetail.expYear).format()),
      expiry: month + '' + year,
      cvv: '123',
      addressZipCode:this.editCardData.addressZipCode
    });
    this.editNumberPlaceHolder = "**** **** **** " + this.editCardData.number;
    this.cardMaskedNumber = "000000000000" + this.editCardData.number
  }

  get control() {
    return this.addCardform.controls;
  }

  addCardSubmit() {
    this.addCardform.markAllAsTouched();
    if (this.addCardform.invalid) {
      return;
    } else {
      const monthPart = this.addCardform.get('expiry')?.value.substring(0, 2);
      // this.addCardform.addControl('expMonth', this.fb.control(monthPart));
      const yearPart = '20' + this.addCardform.get('expiry')?.value.substring(2);
      // this.addCardform.addControl('expYear', this.fb.control(`20${yearPart}`));

      this.addCardform.get('expMonth')?.patchValue(monthPart);
      this.addCardform.get('expYear')?.patchValue(yearPart);
      const currentMonth = (new Date().getMonth() + 1).toString();
      const currentYear = new Date().getFullYear().toString();
      if ((Number(currentYear) + 50) < Number(yearPart) || (Number(currentYear) == Number(yearPart) && Number(monthPart) < Number(currentMonth)) || Number(currentYear) > Number(yearPart)) {
        this.alertService.error("Your card's expiration year is invalid.");
        return;
      }

      this.emitFormData.emit(this.addCardform);
    }
    //this.cardVisibledata.emit();
  }

  onExpiryDateChange() {
    const expirationDate = this.cardExpiration;
    if (!expirationDate) {
      return;
    }
    const pattern = /^(0[1-9]|1[0-2])\/\d{2}$/;
    if (!pattern.test(expirationDate)) {
      this.addCardform.controls['expiry']?.setErrors({
        invalidExpiryDate: true,
      });
    } else {
      this.addCardform.controls['expiry']?.setErrors(null);
    }
    const [month, year] = expirationDate.split('/');
    const currentDate = new Date();
    const cardExpirationDate = new Date(
      2000 + parseInt(year, 10),
      parseInt(month, 10) - 1
    );
    if (cardExpirationDate <= currentDate) {
      this.addCardform.controls['expiry']?.setErrors({ expired: true });
    } else {
      this.addCardform.controls['expiry']?.setErrors(null);
    }
  }

  cardVisible() {
    this.cardVisibledata.emit();
  }
}
