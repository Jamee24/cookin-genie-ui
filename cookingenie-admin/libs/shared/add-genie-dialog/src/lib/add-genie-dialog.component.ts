import {
  ChangeDetectorRef,
  Component,
  EventEmitter,
  Input,
  OnDestroy,
  OnInit,
  Output,
  ViewChild,
  viewChild,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { Guid } from 'guid-typescript';
import { ToastrService } from 'ngx-toastr';
import { Subject, takeUntil } from 'rxjs';
import { Media, GenieService, Regexp, RoleTypes, NumericDirective, GoogleSearchModel, InputNumberDirective } from '@cookingenie/utility';
import {
  IAddressModel,
  ICGCommission,
  IGenieModel,
} from '@cookingenie/utility';
import { NgForm, Validators, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { GooglePlaceDirective } from 'ngx-google-places-autocomplete';
import * as moment from 'moment';
import { Router } from '@angular/router';
import { ImageUploadComponent } from '@cookingenie/ui';
import { BsDatepickerModule } from 'ngx-bootstrap/datepicker';
import { NgSelectModule } from '@ng-select/ng-select';
import { GoogleLocationSearchComponent } from '@cookingenie/google-location-search';
import { GooglePlaceModule } from "ngx-google-places-autocomplete";
import { NgxMaskDirective, NgxMaskPipe, provideNgxMask } from 'ngx-mask';
declare let google: any;

@Component({
  selector: 'app-add-genie-dialog',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule, NgSelectModule, ImageUploadComponent, NumericDirective, BsDatepickerModule, GoogleLocationSearchComponent, NgxMaskDirective, NgxMaskPipe, InputNumberDirective],
  providers: [provideNgxMask()],
  templateUrl: './add-genie-dialog.component.html',
  styleUrl: './add-genie-dialog.component.scss',
})
export class AddGenieDialogComponent implements OnInit, OnDestroy {
  @ViewChild('placesRef') placesRef!: GooglePlaceDirective;
  @ViewChild('f') form!: NgForm;
  @ViewChild('googleSearchComp') googleSearchComp!: GoogleLocationSearchComponent;
  @Output() emitCloseEvent = new EventEmitter();
  @Output() emitResponseEvent = new EventEmitter();
  @Output() emitOpenInactiveProfileModal = new EventEmitter();
  @Input() genieId: any;
  @Input() genieData: any;
  @Input() manageTabs: any;
  public obj = { apiCalled: false, isClose: false };
  public stateCollection = [];
  public tabId: any;
  currentPage: any;
  public cityCollection = [];
  public zipCodeCollection = [];
  //public serviceAreaCollection = [{ text: '2', value: 2 }, { text: '5', value: 5 }, { text: '7', value: 7 }, { text: '10', value: 10 }, { text: '15', value: 15 }, { text: '20', value: 20 }, { text: '25', value: 25 }, { text: '30', value: 30 }, { text: '35', value: 35 }, { text: '40', value: 40 }, { text: '50', value: 50 }, { text: '60', value: 60 }, { text: '70', value: 70 }, { text: '80', value: 80 }, { text: '90', value: 90 }, { text: '100', value: 100 }, { text: '110', value: 110 }];
  public serviceAreaCollection: any[] = [];
  public genieModel = {} as IGenieModel;
  public partiallySaved = true;
  public emailPattern = Regexp.email;
  public fileView: any = null;
  public isFileUploaded = true;
  public isPhoneExist = false;
  public isNumberVOIP = false;
  public isEmailExist = false;
  public ngUnsubscribe$ = new Subject();
  public fileId: any = null;
  public partiallySavedButton = true;
  public isButtonDisabled = false;
  public options = { componentRestrictions: { country: ['US'] } };
  public emptyGuid = Guid.EMPTY;
  public isApiCalled = false;
  public minimumOrderValue = 0;
  maxCategoryAllowed = 0;
  maxDishAllowed = 0;
  commissionType = 1;
  public decimalAccept = 2;
  genieResult: any;
  checkresult: any;
  today = new Date();
  checkgenie = false;
  imagePath: any = './assets/images/defaul_user.jpg';
  public config = {
    isAnimated: true,
    showWeekNumbers: false,
    containerClass: 'theme-green',
    dateInputFormat: 'MM-DD-YYYY',
  };
  disbursementglobalsetting: any;
  public maxSelectionDate = new Date(
    this.today.setFullYear(this.today.getFullYear() - 18)
  );

  ServiceStylesOptions: any[] = [
    { id: 0, name: 'Family Style', disabled: true, selected: true },
    { id: 1, name: 'Plating', selected: false },
    { id: 2, name: 'Full Service', selected: false },
  ];
  showStatusNav = false;
  constructor(
    private genieService: GenieService,
    private mediaService: Media,
    private alertService: ToastrService,
    private router: Router,
  ) {
    this.servicestyle();
    this.genieModel.addressModel = {} as IAddressModel;
    this.genieModel.globalCommissionModel = {} as ICGCommission;
    this.genieModel.genieId = Guid.EMPTY;
    this.genieModel.email = '';
    this.genieModel.phoneNumber = '';
    this.genieModel.story = '';
    this.genieModel.coverageArea = null;
    this.genieModel.leadTime = null;
    this.genieModel.roleId = 2;
    this.genieModel.fileModel = null;
    this.genieModel.isActive = false;
    this.genieModel.partiallySaved = true;
    this.genieModel.addressModel.addressLine1 = '';
    this.genieModel.addressModel.addressLine2 = '';
    this.genieModel.addressModel.zipId = null;
    this.genieModel.addressModel.cityId = null;
    this.genieModel.addressModel.stateId = null;
    this.genieModel.minimumOrderValue = null;
    this.genieModel.globalCommissionModel.commissionType = this.commissionType;
    this.genieModel.globalCommissionModel.commission = null;
    this.genieModel.maxCategoryAllowed = null;
    this.genieModel.maxDishAllowed = null;
    this.genieModel.dateOfBirth = null;
    this.genieModel.statusId = true;
    this.genieModel.allowActiveGenie = false;
    this.genieModel.statusReason = null;
    this.genieModel.isEvaluated = false;
    this.genieModel.serviceStyle = [this.ServiceStylesOptions[0]];
  }

  ngOnInit(): void {
    this.coverageAreaCollection();

    this.getMinimumOrderValue();
    if (this.genieId != Guid.EMPTY) {
      this.genieService.GetGenieDetail(this.genieId).subscribe((result) => {
        this.genieResult = result.data;
        if (result.data) {
          this.genieModel.genieId = result.data.genieId;
          this.genieModel.isActive = result.data.isActive;
          this.genieModel.isEvaluated = result.data.isEvaluated;
          this.genieModel.allowActiveGenie = result.data.allowActiveGenie;
          this.genieModel.fileId = result.data.genieUserDetailModel.fileId;
          this.genieModel.leadTime = result.data.leadTime;
          this.genieModel.coverageArea = result.data.coverageArea
            ? result.data.coverageArea
            : null;
          this.genieModel.sequenceNo = result.data.sequenceNo;
          this.genieModel.story = result.data.story;
          this.genieModel.firstName =
            result.data.genieUserDetailModel.firstName;
          this.genieModel.lastName = result.data.genieUserDetailModel.lastName;
          this.genieModel.email = result.data.genieUserDetailModel.email;
          this.genieModel.phoneNumber =
            result.data.genieUserDetailModel.phoneNumber;
          this.genieModel.addressModel.addressId =
            result.data.genieUserDetailModel.addressId;
          this.genieModel.addressModel.addressLine1 =
            result.data.genieUserDetailModel.addressLine1;
          this.genieModel.addressModel.addressLine2 =
            result.data.genieUserDetailModel.addressLine2;
          this.genieModel.addressModel.addressType =
            result.data.genieUserDetailModel.addressTypeId;
          this.genieModel.addressModel.countryId = 1;
          this.genieModel.addressModel.stateId =
            result.data.genieUserDetailModel.stateId;
          this.genieModel.addressModel.cityId =
            result.data.genieUserDetailModel.cityId;
          this.genieModel.addressModel.zipId =
            result.data.genieUserDetailModel.zipId;
          this.genieModel.partiallySaved = result.data.partiallySaved;
          this.genieModel.addressModel.CityName =
            result.data.genieUserDetailModel.city;
          this.genieModel.addressModel.StateName =
            result.data.genieUserDetailModel.state;
          this.genieModel.addressModel.StateShortName =
            result.data.genieUserDetailModel.stateCode;
          this.genieModel.addressModel.latitude =
            result.data.genieUserDetailModel.latitude;
          this.genieModel.addressModel.longitude =
            result.data.genieUserDetailModel.longitude;
          this.genieModel.addressModel.zipCode =
            result.data.genieUserDetailModel.zipCode;

          if (result.data.filePath) {
            this.imagePath = result.data.filePath;
          }

          //if (result.data.filePath != null && result.data.filePath != '') {
          //  var model = {
          //    "contentId": result.data.genieId,
          //    "contentPath": result.data.filePath
          //  }
          //  var finalModel = {
          //    "collection": [model]
          //  }
          //  this.mediaService.getFileUrl(finalModel).pipe(takeUntil(this.ngUnsubscribe$)).subscribe(x => {
          //    this.imagePath  = x?.data[0]?.renderViewPath;
          //    this.fileView = x?.data[0]?.renderViewPath;
          //  });
          //}

          this.genieModel.rating = result.data.rating;
          this.genieModel.statusId = result.data.statusId;
          this.genieModel.statusReason = null;
          this.genieModel.reviewCount = result.data.reviewCount;
          this.genieModel.serviceArea = result.data.serviceArea;
          this.partiallySaved = this.genieModel.partiallySaved;
          this.genieModel.minimumOrderValue =
            result?.data?.minimumOrderValue != null
              ? result?.data?.minimumOrderValue?.toFixed(2)
              : this.minimumOrderValue.toFixed(2);
          this.genieModel.globalCommissionModel.commissionType =
            result.data.globalCommissionModel.commissionType;
          this.genieModel.globalCommissionModel.commission =
            result.data.globalCommissionModel.commission;
          this.genieModel.maxCategoryAllowed = result.data.maxCategoryAllowed;
          this.genieModel.maxDishAllowed = result.data.maxDishAllowed;
          this.genieModel.isUpcomingOrder =
            result.data.genieUserDetailModel.isUpcomingOrder;
          if (result.data.dateOfBirth == null) {
            this.genieModel.dateOfBirth = null;
          } else {
            this.genieModel.dateOfBirth = moment(
              result.data.dateOfBirth
            ).toDate();
          }
          if (this.genieModel.partiallySaved) {
            this.partiallySavedButton = true;
          }
          this.commissionType =
            result.data.globalCommissionModel.commissionType;
          if (result.data.serviceStyle.length > 0) {
            this.genieModel.serviceStyle = result.data.serviceStyle;
          }
          this.showStatusNav = true;
        }
      });
    } else {
      this.showStatusNav = true;
      this.getglobalmaxCategoryValue();
      this.genieService.disbursementGlobalSeeting().subscribe((result) => {
        this.disbursementglobalsetting = result.data;
        this.genieModel.globalCommissionModel.commissionType =
          this.disbursementglobalsetting.commissionType;
        if (this.disbursementglobalsetting.commissionType == 1) {
          this.genieModel.globalCommissionModel.commission =
            this.disbursementglobalsetting.commission.toFixed(2);
        } else {
          this.genieModel.globalCommissionModel.commission =
            this.disbursementglobalsetting.commission;
        }

        this.commissionType = this.disbursementglobalsetting.commissionType;
      });
      const defualtstyle = [];
      defualtstyle.push('d6353756-598e-78b1-0df9-0dc5d1752461');
      this.genieModel.serviceStyle = defualtstyle;
    }
  }

  trackByFn(item) {
    return item.id;
  }
  servicestyle() {
    this.genieService.servicestyle().subscribe((resutl) => {
      this.ServiceStylesOptions = [];
      this.ServiceStylesOptions = resutl.data;
      //if (this.genieResult?.serviceStyle?.length>0) {

      //  this.genieModel.serviceStyle = this.genieResult.serviceStyle;
      //}
    });
  }
  removeServiceStyleOption(option) {
    if (!option.disabled) {
      const index = this.ServiceStylesOptions.indexOf(option);
      if (index > -1) {
        this.ServiceStylesOptions.splice(index, 1);
      }
    }
  }
  getglobalmaxCategoryValue() {
    this.genieService.getglobalmaxCategoryValue().subscribe((result) => {
      this.genieModel.maxCategoryAllowed =
        result.data.maxCategoryAllowed.toFixed();
      this.genieModel.maxDishAllowed = result.data.maxDishAllowed.toFixed();
    });
  }
  coverageAreaCollection() {
    this.genieService.coverageAreaCollection().subscribe((result) => {
      this.serviceAreaCollection = result.data;
    });
  }
  getMinimumOrderValue() {
    this.genieService.GetMinimumOrderValue().subscribe((result) => {
      this.minimumOrderValue = result.data;
      this.genieModel.minimumOrderValue = this.minimumOrderValue.toFixed(2);
    });
  }

  handleCommissionType(type): void {
    this.commissionType = type;
    this.decimalAccept = 2;
    if (this.genieModel.globalCommissionModel.commission) {
      this.genieModel.globalCommissionModel.commission = Math.round(
        this.genieModel.globalCommissionModel.commission
      );
    }
  }

  closeComponent(res): void {
    this.emitCloseEvent.emit(true);
  }

  fileModelChange(event: any): void {
    let reader = new FileReader();
    if (event.target.files && event.target.files.length > 0) {
      let file = event.target.files[0];
      const img = new Image();
      img.src = window.URL.createObjectURL(file);
      reader.readAsDataURL(file);
      reader.onload = (e: any) => {
        setTimeout(() => {
          let width = img.naturalWidth;
          let height = img.naturalHeight;
          window.URL.revokeObjectURL(img.src);
          if (width < 570 || height < 570) {
            this.alertService.error('Minimum image size should be 570 x 570');
            return;
          } else if (height > 570) {
            this.alertService.error('Maximum image height should be 570');
            return;
          } else {
            let filesAmount = event.target.files.length;
            for (let i = 0; i < filesAmount; i++) {
              let reader = new FileReader();
              reader.readAsDataURL(event.target.files[0]);
              reader.onload = (_event) => {
                this.imagePath = reader.result;
              };
              this.mediaService
                .uploadImages(event.target.files[i])
                .pipe(takeUntil(this.ngUnsubscribe$))
                .subscribe((result) => {
                  if (result) {
                    this.genieModel.fileModel = result.data;
                    this.isFileUploaded = true;
                  }
                });
            }
          }
        }, 500);
      };
    }
  }

  processToUploadServer(data: any): void {
    if (data) {
      this.mediaService
        .uploadImages(data)
        .pipe(takeUntil(this.ngUnsubscribe$))
        .subscribe((result) => {
          if (result.data) {
            this.genieModel.fileModel = result.data;
            this.isFileUploaded = true;
          }
        });
    }
  }

  onCheckPhoneUnique(event): void {
    this.isPhoneExist = false;
    this.isNumberVOIP = false;
    this.genieService
      .CheckVOIPNumber(event)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((res) => {
        if (res.data.isVoip) {
          this.isNumberVOIP = res.data.isVoip;
        } else {
          const payload = {
            phoneNumber: event,
            userId:
              this.genieModel.genieId == Guid.EMPTY
                ? null
                : this.genieModel.genieId,
            roleId: RoleTypes.Chef,
          };
          this.genieService
            .CheckPhoneNumberExist(payload)
            .pipe(takeUntil(this.ngUnsubscribe$))
            .subscribe((res) => {
              this.isPhoneExist = res.data.data;
            });
        }
      });
  }

  onCheckEmailExist(event): void {
    const payload = {
      email: event,
      userId:
        this.genieModel.genieId == Guid.EMPTY ? null : this.genieModel.genieId,
      roleId: RoleTypes.Chef,
    };
    this.genieService
      .CheckEmailExist(payload)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((res) => {
        this.isEmailExist = res.data.data;
      });
  }

  public updateValueAndValidityEvent(form) {
    for (const key in form.controls) {
      form.get(key).updateValueAndValidity();
    }
  }

  setValidatorAddressFileds(): void {
    this.form.form.get('addressLine1').setValidators([Validators.required]);
    this.form.form.get('StateName').setValidators([Validators.required]);
    this.form.form.get('CityName').setValidators([Validators.required]);
    this.form.form.get('zipCode').setValidators([Validators.required]);
    this.form.form.get('coverageArea').setValidators([Validators.required]);
    if (this.genieModel.statusId == false) {
      this.form.form.get('statusReason').setValidators([Validators.required]);
    }
    //this.form.form.get('maxDishAllowed').setValidators([Validators.required, Validators.min(1)]);
    //this.form.form.get('maxCategoryAllowed').setValidators([Validators.required, Validators.min(1)]);
    this.updateValueAndValidityEvent(this.form.form);
  }

  onSubmit(form: any, event: any): void {
    //this.checkstatus();
    this.isButtonDisabled = true;
    this.partiallySaved = event;
    this.genieModel.minimumOrderValue = Math.trunc(
      this.genieModel.minimumOrderValue
    );
    this.form.form.patchValue({
      minimumOrderValue: this.genieModel.minimumOrderValue,
    });
    if (!this.partiallySaved) {
      this.setValidatorAddressFileds();
    } else if (
      Object.keys(this.genieModel.addressModel).length > 0 &&
      this.genieModel.addressModel.zipId &&
      this.partiallySaved
    ) {
      this.setValidatorAddressFileds();
    } else {
      this.form.form.get('addressLine1').clearValidators();
      this.form.form.get('StateName').clearValidators();
      this.form.form.get('CityName').clearValidators();
      this.form.form.get('zipCode').clearValidators();
      this.form.form.get('coverageArea').clearValidators();
      // this.form.form.get('dishesPerCategory').clearValidators();
      // this.form.form.get('categoryPerOrder').clearValidators();
      this.form.form.get('maxDishAllowed').setValidators([Validators.min(1)]);
      this.form.form
        .get('maxCategoryAllowed')
        .setValidators([Validators.min(1)]);
      this.updateValueAndValidityEvent(this.form.form);
    }
    if (form.valid) {
      if (this.isEmailExist || this.isPhoneExist || this.isNumberVOIP) {
        this.isButtonDisabled = false;
        return;
      }
      if (
        this.genieModel.genieId != Guid.EMPTY &&
        (this.genieModel.isActive || this.genieModel.isEvaluated)
      ) {
        this.genieService
          .CheckDishCategoryValidation(this.genieModel.genieId)
          .pipe(takeUntil(this.ngUnsubscribe$))
          .subscribe((res) => {
            if (!res.data.data) {
              this.alertService.warning(
                'We recommend adding a minimum of 4 starters (Appetizers/salads) and 4 entrees.'
              );
            }
          });
      }

      if (
        this.partiallySaved &&
        Object.keys(this.genieModel.addressModel).length == 0
      ) {
        this.genieModel.addressModel = null;
      }
      if (this.genieModel.addressModel != null) {
        this.genieModel.addressModel.addressType = 4;
        this.genieModel.addressModel.countryId = 1;
        this.genieModel.addressModel.stateId = Number(
          this.genieModel.addressModel.stateId
        );
        this.genieModel.addressModel.cityId = Number(
          this.genieModel.addressModel.cityId
        );
        this.genieModel.addressModel.zipId = Number(
          this.genieModel.addressModel.zipId
        );
      }
      this.genieModel.partiallySaved = event;
      const emailValidate = {
        email: this.genieModel.email,
        userId:
          this.genieModel.genieId == Guid.EMPTY
            ? null
            : this.genieModel.genieId,
        roleId: RoleTypes.Chef,
      };
      this.genieService
        .CheckEmailExist(emailValidate)
        .pipe(takeUntil(this.ngUnsubscribe$))
        .subscribe((res) => {
          if (res.data) {
            this.isButtonDisabled = false;
            this.isEmailExist = res.data;
          }
            this.genieService
              .CheckVOIPNumber(this.genieModel.phoneNumber)
              .pipe(takeUntil(this.ngUnsubscribe$))
              .subscribe((res) => {
                if (res.data.isVoip) {
                  this.isButtonDisabled = false;
                  this.isNumberVOIP = res.data.isVoip;
                } else {
                  const Phonevalidationload = {
                    phoneNumber: this.genieModel.phoneNumber,
                    userId:
                      this.genieModel.genieId == Guid.EMPTY
                        ? null
                        : this.genieModel.genieId,
                    roleId: RoleTypes.Chef,
                  };
                  this.genieService
                    .CheckPhoneNumberExist(Phonevalidationload)
                    .pipe(takeUntil(this.ngUnsubscribe$))
                    .subscribe((res) => {
                      if (res.data) {
                        this.isButtonDisabled = false;
                        this.isPhoneExist = res.data;
                      } else {
                        this.postGenieDetail(this.genieModel);
                      }
                    });
                }
              });
          
        });
    } else {
      this.isButtonDisabled = false;
      this.form.control.markAllAsTouched();
    }
  }

  postGenieDetail(genieModel) {
    if (!this.isApiCalled) {
      this.isApiCalled = true;
      this.genieService.insertGenie(genieModel).subscribe((response) => {
        this.isApiCalled = false;
        this.isButtonDisabled = false;
        if (response.data.success) {
          this.alertService.success(response.data.message);
          if (this.tabId == 2) {
            const model = {
              apicalled: true,
            };
            this.genieService.updateAllowButtonStatusSubject.next(model);
          }

          this.obj.apiCalled = true;
          this.emitResponseEvent.emit(true);
          this.emitCloseEvent.emit(true);
          if (genieModel.statusId == false) {
            this.router.navigate(['/genie/list', 3]);
          }
        } else {
          this.alertService.error(response.data.message);
        }
      });
    }
  }

  // handleAddressChange(event): void {
  //   this.GetMapAddress(event.address_components, event.geometry);
  //   if (event.geometry != undefined) {
  //     this.setGeometry(event.geometry);
  //   }
  // }
  // GetMapAddress(response: any, latlong: any): void {
  //   if (response != undefined) {
  //     let that = this;
  //     let addressLine1 = '';
  //     that.genieModel.addressModel.addressLine1 = null;
  //     that.genieModel.addressModel.addressLine2 = null;
  //     that.genieModel.addressModel.CityName = null;
  //     that.genieModel.addressModel.StateName = null;
  //     that.genieModel.addressModel.StateShortName = null;
  //     that.genieModel.addressModel.latitude = null;
  //     that.genieModel.addressModel.longitude = null;
  //     that.genieModel.addressModel.zipCode = null;
  //     response.forEach((element) => {
  //       if (element.types.find((t) => t == 'street_number')) {
  //         addressLine1 = element.long_name;
  //       }
  //       if (element.types.find((t) => t == 'route')) {
  //         addressLine1 = addressLine1 + ' ' + element.long_name;
  //       }
  //       if (addressLine1 != '') {
  //         that.genieModel.addressModel.addressLine1 = addressLine1;
  //       }
  //       if (element.types.find((t) => t == 'administrative_area_level_3')) {
  //         if (that.genieModel.addressModel.addressLine1 == '') {
  //           that.genieModel.addressModel.addressLine1 = element.long_name;
  //         } else {
  //           that.genieModel.addressModel.addressLine2 = element.long_name;
  //         }
  //       }
  //       if (
  //         element.types.find(
  //           (t) => t == 'locality' || t == 'sublocality_level_1'
  //         )
  //       ) {
  //         that.genieModel.addressModel.CityName = element.long_name;
  //       }

  //       if (element.types.find((t) => t == 'administrative_area_level_1')) {
  //         that.genieModel.addressModel.StateName = element.long_name;
  //         that.genieModel.addressModel.StateShortName = element.short_name;
  //       }
  //       if (element.types.find((t) => t == 'postal_code')) {
  //         that.genieModel.addressModel.zipCode = element.long_name;
  //       }
  //     });
  //     if (
  //       that.genieModel.addressModel.zipCode == null ||
  //       that.genieModel.addressModel.zipCode == ''
  //     ) {
  //       const geoCoder = new google.maps.Geocoder();
  //       const lat = latlong.location.lat();
  //       const lng = latlong.location.lng();
  //       const latlng = new google.maps.LatLng(lat, lng);
  //       geoCoder.geocode({ location: latlng }, (res, status) => {
  //         if (status == google.maps.GeocoderStatus.OK) {
  //           if (res[0]) {
  //             for (let j = 0; j < res[0].address_components.length; j++) {
  //               if (res[0].address_components[j].types[0] == 'postal_code') {
  //                 that.genieModel.addressModel.zipCode =
  //                   res[0].address_components[j].long_name;
  //               }
  //             }
  //           }
  //         }
  //       });
  //     }

  //     if (
  //       that.genieModel.addressModel.CityName == '' ||
  //       that.genieModel.addressModel.CityName == null
  //     ) {
  //       response.forEach(function (element: any) {
  //         if (
  //           element.types.find((t: any) => t == 'administrative_area_level_3')
  //         ) {
  //           that.genieModel.addressModel.CityName = element.long_name;
  //         }
  //       });
  //     }
  //     if (
  //       that.genieModel.addressModel.CityName == null ||
  //       that.genieModel.addressModel.CityName == ''
  //     ) {
  //       const geoCoder = new google.maps.Geocoder();
  //       const lat = latlong.location.lat();
  //       const lng = latlong.location.lng();
  //       const latlng = new google.maps.LatLng(lat, lng);
  //       geoCoder.geocode({ location: latlng }, (res, status) => {
  //         if (status == google.maps.GeocoderStatus.OK) {
  //           if (res[0]) {
  //             for (let j = 0; j < res[0].address_components.length; j++) {
  //               if (
  //                 res[0].address_components[j].types[0] == 'locality' ||
  //                 res[0].address_components[j].types[0] ==
  //                 'sublocality_level_1' ||
  //                 res[0].address_components[j].types[0] ==
  //                 'administrative_area_level_3'
  //               ) {
  //                 that.genieModel.addressModel.CityName =
  //                   res[0].address_components[j].long_name;
  //               }
  //             }
  //           }
  //         }
  //       });
  //     }
  //   }
  // }

  // setGeometry(geometry: any): void {
  //   this.genieModel.addressModel.latitude = geometry.location.lat();
  //   this.genieModel.addressModel.longitude = geometry.location.lng();
  // }

  // async setZipCode() {
  //   {
  //     let that = this;
  //     const geoCoder = new google.maps.Geocoder();
  //     return await new Promise((resolve, reject) => {
  //       geoCoder.geocode(
  //         { address: this.genieModel.addressModel.addressLine1 },
  //         (results, status) => {
  //           if (results.length > 0) {
  //             that.GetMapAddress(
  //               results[0].address_components,
  //               results[0].geometry
  //             );
  //             that.setGeometry(results[0].geometry);
  //           } else {
  //             reject(false);
  //           }
  //         }
  //       );
  //     });
  //   }
  // }

  openInactiveProfileModal(): void {
    this.emitOpenInactiveProfileModal.emit(true);
  }

  onStatusUpdate(type: number): void {
    if (type == 1) {
      this.genieModel.isActive = true;
      this.genieModel.isEvaluated = false;
    } else if (type == 2) {
      this.genieModel.isEvaluated = true;
    } else {
      this.genieModel.isActive = false;
      this.genieModel.isEvaluated = false;
    }
  }

  getGoogleSearchData(data: GoogleSearchModel): void {
    if (data && this.genieModel) {
      this.genieModel.addressModel.latitude = data.lat;
      this.genieModel.addressModel.longitude = data.long;
      this.genieModel.addressModel.addressLine1 = data.addressLine1 ? data.addressLine1 : '';
      this.genieModel.addressModel.addressLine2 = data.addressLine2 ? data.addressLine2 : '';
      this.genieModel.addressModel.CityName = data.city ? data.city : '';
      this.genieModel.addressModel.CityName = data.city ? data.city : '';
      this.genieModel.addressModel.StateName = data.state ? data.state : '';
      this.genieModel.addressModel.StateShortName = data.stateShortName ? data.stateShortName : '';
      this.genieModel.addressModel.zipCode = data.zipCode ? data.zipCode : '';
      if (!this.genieModel.addressModel.addressLine1 && this.googleSearchComp) this.googleSearchComp.addressInputRef.nativeElement.value = '';
    }
  }

  handleAddressValue(value: string): void {
    this.genieModel.addressModel.addressLine1 = value ? value : '';
  }

  ngOnDestroy(): void {
    this.ngUnsubscribe$.next(true);
    this.ngUnsubscribe$.complete();
    document.body.classList.remove('overflow-hidden');
  }
}
