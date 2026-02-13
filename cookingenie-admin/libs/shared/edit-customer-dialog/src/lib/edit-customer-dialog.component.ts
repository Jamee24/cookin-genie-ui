import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, OnDestroy, OnInit, Output } from '@angular/core';
import { FormArray, FormBuilder, FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Guid } from 'guid-typescript';
import { ToastrService } from 'ngx-toastr';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { GenieService, Regexp, RoleTypes, CustomerService, atLeastOneCheckboxCheckedValidator, DEFAULT_DATE_MONTH_DAY_YEAR, DEFAULT_DATE_ISO } from '@cookingenie/utility';
import { NgxMaskDirective, NgxMaskPipe, provideNgxMask } from 'ngx-mask';
import { BsDatepickerModule } from 'ngx-bootstrap/datepicker';
import { format } from 'date-fns';
import { NgxSpinnerService } from 'ngx-spinner';

@Component({
  selector: 'app-edit-customer-dialog',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, NgxMaskDirective, NgxMaskPipe,BsDatepickerModule,FormsModule],
  providers: [provideNgxMask()],
  templateUrl: './edit-customer-dialog.component.html',
  styleUrl: './edit-customer-dialog.component.scss',
})
export class EditCustomerDialogComponent implements OnInit, OnDestroy {

  @Output() emitCloseEvent = new EventEmitter();
  @Input() customerData: any;
  @Input() dietaryData: any[] = [];
  public dynamicForm!: FormGroup;
  public isPhoneExist = false;
  public isEmailExist = false;
  public isNumberVOIP = false;
  public ngUnsubscribe$ = new Subject();
  public obj = { apiCalled: false, isClose: false };
  public submitted = false;
  public dietaryCollection = [];
  public isDietary = true;
  public hasSubmitDisabled = false;
  today = new Date();
  public config = {
    showWeekNumbers: false,
    containerClass: 'theme-green',
  };
    
  constructor(
    private formBuilder: FormBuilder,
    private customerService: CustomerService,
    private genieService: GenieService,
    private alertService: ToastrService,
    private spinnerService: NgxSpinnerService
  ) {
    this.createDynamicForm();

    this.dynamicForm.controls['phoneNumber'].valueChanges.subscribe((res) => {
      if (res) {
        this.isPhoneExist = false;
      }
    });
  }

  ngOnInit(): void {
    this.initiliazeData();
    this.getCustomerDetail();
    
    //if (this.f['dietary'].value) {
    //  this.dynamicForm.get('dietaries').setValidators([atLeastOneCheckboxCheckedValidator()]);
    //  this.dynamicForm.updateValueAndValidity();
    //}
    this.dietaryCollection.forEach((x) => this.addDietaryControls(x));

    if (this.dietaryData) {
      const filterdata = this.dietaryData.filter((x) => x.isSelected);
      if (filterdata && filterdata.length > 0) {
        this.onChangeDietaryRestrictions(true);
      }
    }
    this.getDietaryRestriction();
  }

  getCustomerDetail() {
    this.customerService.getCustomer(this.customerData.userId).subscribe((result) => {
      this.customerData = result?.data;
      this.initiliazeData();
    });
  }

  get f() {
    return this.dynamicForm.controls;
  }

  createDynamicForm(): void {
    this.dynamicForm = this.formBuilder.group({
      id: [Guid.EMPTY],
      isAdmin: [true],
      featureNote: [null],
      email: [null, [Validators.pattern(Regexp.email)]],
      preference: [null],
      otherInfo: [null],
      phoneNumber: [null, [Validators.required, Validators.minLength(10)]],
      dietary: [true],
      dietaries: this.formBuilder.array([]),
      name: this.formBuilder.group({
        firstName: [null, Validators.required],
        lastName: [null],
      }),
      isHost: [false],
      dateOfBirthday:[null],
      anniversaryDate:[null]
    });
  }

  addDietaryControls(wData: any) {
    (this.dynamicForm.get('dietaries') as FormArray).push(
      this.buildDietaryFormGroup(wData)
    );
  }

  buildDietaryFormGroup(item: any): FormGroup {
    const controls = this.formBuilder.group({
      id: item.dietaryId,
      isSelected: item.isSelected,
      name: item.name,
      otherDescription: item.otherDescription ? item.otherDescription : null,
      SequwnceNumber: item.sequenceNo,
    });
    if (item.name == 'other') {
      controls.addControl(
        'otherDescription',
        new FormControl(item.otherDescription)
      );
      if (item.isSelected) {
        controls.setValidators([Validators.required]);
        controls.updateValueAndValidity();
      }
    } else {
      controls.removeControl('otherDescription');
    }
    return controls;
  }

  getDietaryRestriction(): void {
    this.genieService
      .getDietaryRestriction(this.customerData.userId)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((result) => {
        this.dietaryCollection = result?.data.userDietaryDto;
        this.dietaryCollection.forEach((x) => this.addDietaryControls(x));
        if (!this.dietaryCollection.find((x: any) => x.isSelected === true)) {
          this.isDietary = false;
          this.dynamicForm.patchValue({
            dietary: false,
          });
          this.dynamicForm.controls['dietaries'].clearValidators();
          this.dynamicForm.updateValueAndValidity();
        } else {
          this.isDietary = true;
          this.dynamicForm.patchValue({
            dietary: true,
          });
          this.dynamicForm.controls['dietaries'].setValidators([atLeastOneCheckboxCheckedValidator()]);
          this.dynamicForm.updateValueAndValidity();
        }
      });
  }

  onCheckEmailExist(): void {
    if (this.dynamicForm.controls['email'].valid) {
      const payload = {
        email: this.dynamicForm.controls['email'].value,
        userId: this.dynamicForm.controls['id'].value,
        roleId: RoleTypes.Customer,
      };
      this.genieService
        .CheckEmailExist(payload)
        .pipe(takeUntil(this.ngUnsubscribe$))
        .subscribe((res) => {
          this.isEmailExist = res.data;
        });
    }
  }

  onCheckPhoneUnique(): void {
    if (this.dynamicForm.controls['phoneNumber'].valid) {
      this.genieService
        .CheckVOIPNumber(this.dynamicForm.controls['phoneNumber'].value)
        .pipe(takeUntil(this.ngUnsubscribe$))
        .subscribe((res) => {
          if (res?.data?.isVoip) {
            this.isNumberVOIP = res?.data?.isVoip;
          } else {
            this.isNumberVOIP = false;
            const payload = {
              phoneNumber: this.dynamicForm.controls['phoneNumber'].value,
              userId: this.dynamicForm.controls['id'].value,
              roleId: RoleTypes.Customer,
            };
            this.genieService
              .CheckPhoneNumberExist(payload)
              .pipe(takeUntil(this.ngUnsubscribe$))
              .subscribe((res) => {
                this.isPhoneExist = res?.data;
              });
          }
        });
    } else {
      this.isPhoneExist = false;
      this.isNumberVOIP = false;
    }
  }

  initiliazeData() {
    this.dynamicForm.patchValue({
      id: this.customerData.userId,
      featureNote: this.customerData.featureNote,
      email: this.customerData.email,
      preference: this.customerData.preference,
      otherInfo: this.customerData.otherInfo,
      name: {
        firstName: this.customerData.firstName,
        lastName: this.customerData.lastName,
      },
      phoneNumber: this.customerData.phone,
      isHost: this.customerData.isHost,
      dateOfBirthday:this.customerData.dateOfBirthday? format(new Date(this.customerData.dateOfBirthday), DEFAULT_DATE_MONTH_DAY_YEAR) : null     ,
      anniversaryDate:this.customerData.anniversaryDate? format(new Date(this.customerData.anniversaryDate), DEFAULT_DATE_MONTH_DAY_YEAR) : null
    });
  }

  onSubmit() {
    this.spinnerService.show();
    this.hasSubmitDisabled = true;
    this.submitted = true;
    if (this.dynamicForm.invalid) {
      this.hasSubmitDisabled = false;
      this.spinnerService.hide();
      return;
    } if (this.isEmailExist || this.isPhoneExist || this.isNumberVOIP) {
      this.hasSubmitDisabled = false;
      this.spinnerService.hide();
      return;
    }
    // const dateOfBirthday = this.dynamicForm.get('dateOfBirthday')?.value ? format(new Date(this.dynamicForm.get('dateOfBirthday')?.value), DEFAULT_DATE_ISO) : null;
    // const anniversaryDate = this.dynamicForm.get('anniversaryDate')?.value ? format(new Date(this.dynamicForm.get('anniversaryDate')?.value), DEFAULT_DATE_ISO) : null;
    // this.dynamicForm.patchValue({
    //   dateOfBirthday,
    //   anniversaryDate
    // });
    const emailPayload = {
      email: this.dynamicForm.controls['email'].value,
      userId: this.dynamicForm.controls['id'].value,
      roleId: RoleTypes.Customer,
    };
    this.genieService
      .CheckEmailExist(emailPayload)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((res) => {
        if (res.data) {
          this.hasSubmitDisabled = false;
          this.isEmailExist = res.data;
          this.spinnerService.hide();
        } else {
          this.genieService
            .CheckVOIPNumber(this.dynamicForm.controls['phoneNumber'].value)
            .pipe(takeUntil(this.ngUnsubscribe$))
            .subscribe((res) => {
              if (res.isVoip) {
                this.hasSubmitDisabled = false;
                this.isNumberVOIP = res?.data?.isVoip;
                this.spinnerService.hide();
              } else {
                const phonePayload = {
                  phoneNumber: this.dynamicForm.controls['phoneNumber'].value,
                  userId: this.dynamicForm.controls['id'].value,
                  roleId: RoleTypes.Customer,
                };
                this.genieService
                  .CheckPhoneNumberExist(phonePayload)
                  .pipe(takeUntil(this.ngUnsubscribe$))
                  .subscribe((res) => {
                    if (res.data) {
                      this.hasSubmitDisabled = false;
                      this.isPhoneExist = res?.data;
                      this.spinnerService.hide();
                    } else {
                      const payload = this.dynamicForm.value;
                      payload.dateOfBirthday = this.dynamicForm.get('dateOfBirthday')?.value ? format(new Date(this.dynamicForm.get('dateOfBirthday')?.value), DEFAULT_DATE_ISO) : null;
                      payload.anniversaryDate = this.dynamicForm.get('anniversaryDate')?.value ? format(new Date(this.dynamicForm.get('anniversaryDate')?.value), DEFAULT_DATE_ISO) : null;
                      this.customerService.updateCustomerInfo(payload).subscribe((result) => {
                          const dietaryModel = {
                            FoodPreferences: this.dynamicForm.value.preference,
                            updateDietaryRestrictionModel: this.dynamicForm.value.dietaries.map((dietary: any) => {
                              return {
                                Id: this.customerData.userId,
                                DietaryId: dietary.id,
                                Name: dietary.name,
                                IsSelected: dietary.isSelected,
                                OtherDescription: dietary.otherDescription,
                                IsDietaryAdded: this.dynamicForm.controls["dietary"].value,
                                SequwnceNumber: dietary.SequwnceNumber
                              };
                            })
                          };
                          this.spinnerService.hide();
                          this.customerService.updateDietary(dietaryModel).pipe(takeUntil(this.ngUnsubscribe$)).subscribe(res => {
                            if (res?.data) {
                              this.alertService.success("Customer information updated successfully");
                            }
                            this.obj.apiCalled = true;
                            this.hasSubmitDisabled = false;
                            this.closeComponent();
                          });
                        });
                    }
                  });
              }
            });
        }
      });
  }

  getSelectedDietaryItems(): any[] {
    return this.dietaryCollection.filter((item) => item.isSelected);
  }

  onChangeDietaryRestrictions(flag?: boolean): void {
    if (this.f['dietary'].value || flag) {
      this.f['dietaries'].setValidators([atLeastOneCheckboxCheckedValidator()]);
      this.f['dietaries'].updateValueAndValidity();
    } else {
      this.f['dietaries'].clearValidators();
      this.f['dietaries'].updateValueAndValidity();
    }
  }
  onDietaryCheckboxChange(item: any, index: number): any {
    const control = this.getFromArrayControl(index);
    if (item.name == 'other') {
      if (item.isSelected) {
        control.get('otherDescription')?.setValidators([Validators.required]);
        control.get('otherDescription')?.updateValueAndValidity();
      } else {
        control.get('otherDescription')?.setValue('');
        control.get('otherDescription')?.clearValidators();
        control.get('otherDescription')?.updateValueAndValidity();
      }
    }
  }

  clearDate(num:number){
    if(num==1){
      this.dynamicForm.get('dateOfBirthday')?.setValue(null);
    }
    else if(num==2){
      this.dynamicForm.get('anniversaryDate')?.setValue(null);
    }
  }


  public getFromArrayControl(index: number) {
    return (<FormArray>this.dynamicForm.controls['dietaries']).at(index);
  }
  closeComponent(): void {
    this.emitCloseEvent.emit(this.obj);
  }
  ngOnDestroy(): void {
    this.ngUnsubscribe$.next(true);
    this.ngUnsubscribe$.complete();
    document.body.classList.remove('overflow-hidden');
  }
}

