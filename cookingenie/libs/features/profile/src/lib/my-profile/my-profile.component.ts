import { ChangeDetectorRef, Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { DialogComponent } from '@cookingenie/dialog';
import { ImageCroppedEvent } from 'ngx-image-cropper';
import Compressor from 'compressorjs';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import {DEFAULT_DATE_YEAR_MONTH_DAYS, DEFAULT_DATE_MONTH_DAY_YEAR, EMPTY_GUID, LocalStorageService, MediaService, TokenService, UserService, RotatedState, SlideUpDownAnimation, FadeInAnimation, DEFAULT_DATE_ISO } from '@cookingenie/utility';
import { Subject, takeUntil } from 'rxjs';
import { Store } from '@ngrx/store';
import { ToastrService } from '@cookingenie/toastr';
import { GetProfile, SetProfilePicture, UserEntity, selectUserData } from '@cookingenie/data-store';
import {  format, parseISO } from 'date-fns';

@Component({
  selector: 'cg-my-profile',
  templateUrl: './my-profile.component.html',
  styleUrls: ['./my-profile.component.scss'],
  animations: [RotatedState, SlideUpDownAnimation, FadeInAnimation]
})
export class MyProfileComponent implements OnInit, OnDestroy {

  @ViewChild('profileImageCropModal') profileImageCropModal!: DialogComponent;

  public profileForm!: FormGroup;
  public userImage: string | ArrayBuffer | null = './assets/images/default/profile.png';
  croppedImage: any = '';
  orignalImage = '';
  calculateFilesize = 0;
  public tempFileData = {
    name: '',
    type: '',
    webkitRelativePath: '',
  };
  public isDOBCalendarDropdownVisible = false;
  public isADCalendarDropdownVisible = false;
  selectedDOB: Date | null = null;
  selectedAD: Date | null = null;
  public showPassword = [false, false, false];
  public currentUserId = EMPTY_GUID;
  public userDetail!: UserEntity;
  public isNumberVOIP = false;
  public showTransactionalSMS = false;
  private fileModel = null;
  private ngUnsubscribe$ = new Subject();

  constructor(
    private fb: FormBuilder,
    private cdr: ChangeDetectorRef,
    private mediaService: MediaService,
    private userService: UserService,
    private tokenService: TokenService,
    private store$: Store,
    private alertService: ToastrService,
    private localStorageService: LocalStorageService,
  ) { }

  ngOnInit(): void {
    this.initForm();
    this.getLoggedInUserDetail();
    // if (this.tokenService.GetUserAvatar() === null) {
    //   this.userImage = './assets/images/default/profile.png';
    // } else {
    //   this.userImage = this.tokenService.GetUserAvatar();
    // }
    this.store$.select(selectUserData).subscribe({
      next: user => {
        if (user) {
          this.userDetail = user;
          this.userImage = user?.filePath ? user.filePath : './assets/images/default/profile.png';
          this.profileForm.value.gender = this.userDetail.gender;
          this.profileForm.patchValue({
            id: this.userDetail.userId,
            email: this.userDetail.email,
            gender: this.userDetail.gender.toString(),
            name: {
              firstName: this.userDetail.firstName,
              lastName: this.userDetail.lastName
            },
            phoneNumber: this.userDetail.phone,
            dateOfBirth: this.userDetail.dateOfBirthday ? format(new Date(this.userDetail.dateOfBirthday), DEFAULT_DATE_MONTH_DAY_YEAR) : null,
            anniversaryDate: this.userDetail.anniversaryDate ? format(new Date(this.userDetail.anniversaryDate), DEFAULT_DATE_MONTH_DAY_YEAR) : null,
            isOptedForTextMessages: this.userDetail.isOptedForTextMessages,
          });
          this.selectedDOB=this.userDetail.dateOfBirthday ? new Date(this.userDetail.dateOfBirthday) : null;
          this.selectedAD=this.userDetail.anniversaryDate ? new Date(this.userDetail.anniversaryDate) : null;
        }
      }
    });
  }


  getLoggedInUserDetail(): void {
    if (this.tokenService.exists()) {
      const details = this.tokenService.getLoggedInDetail();
      if (details) {
        const data = JSON.parse(details);
        this.currentUserId = data?.userId;
      }
      this.getCustomerDetail();
      // this.getStatus(currentUserId);
    }
  }

  getCustomerDetail(): void {
    this.userService.getUserprofile(this.currentUserId)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((res: any) => {
        if (res?.data) {
          this.userDetail = res?.data;
          this.userImage = res?.data.filePath ? res?.data.filePath : './assets/images/default/profile.png';
          this.profileForm.value.gender = this.userDetail.gender;
          this.profileForm.patchValue({
            id: this.userDetail.userId,
            email: this.userDetail.email,
            gender: this.userDetail.gender.toString(),
            name: {
              firstName: this.userDetail.firstName,
              lastName: this.userDetail.lastName
            },
            phoneNumber: this.userDetail.phone,
            dateOfBirth: this.userDetail.dateOfBirthday ? format(new Date(this.userDetail.dateOfBirthday), DEFAULT_DATE_MONTH_DAY_YEAR) : null,
            anniversaryDate: this.userDetail.anniversaryDate ? format(new Date(this.userDetail.anniversaryDate), DEFAULT_DATE_MONTH_DAY_YEAR) : null,
            isOptedForTextMessages: this.userDetail.isOptedForTextMessages
          });

          this.selectedDOB=this.userDetail.dateOfBirthday ? new Date(this.userDetail.dateOfBirthday) : null;
          this.selectedAD=this.userDetail.anniversaryDate ? new Date(this.userDetail.anniversaryDate) : null;

        }
      });
  }

  initForm(): void {
    this.profileForm = this.fb.group({
      id: [0],
      email: [null, [Validators.required, Validators.email, Validators.pattern('^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$')]],
      gender: [0],
      name: this.fb.group({
        firstName: ["", Validators.required],
        lastName: [null],
      }),
      phoneNumber: [null, [Validators.required, Validators.pattern('^[0-9]*$'), Validators.minLength(10)]],
      dateOfBirth: [null],
      anniversaryDate: [null],
      isOptedForTextMessages: [null],
    })
  }

  submitProfile(): void {
    if (this.profileForm.value.email != '') {
      const model = {
        Email: this.profileForm.value.email,
        UserId: this.currentUserId,
        RoleId: 3
      };
      this.userService.emailExists(model)
        .pipe(takeUntil(this.ngUnsubscribe$))
        .subscribe((result: any) => {
          if (result?.data) {
            this.alertService.error('Email already exists.');
            return;
          } else {
            this.postMethod();
          }
        });
    } else {
      this.postMethod();
    }
  }
  postMethod() {
    this.userService
      .CheckVOIPNumber(this.profileForm.value.phoneNumber)
      .subscribe((res) => {
        if (res?.data?.isVoip) {
          this.isNumberVOIP = res?.data?.isVoip;
          this.alertService.error('VoIP number is not allowed.');
          return;
        } else {
          this.validatePhone();
        }
      });
  }

  validatePhone() {
    const model = {
      PhoneNumber: this.profileForm.value.phoneNumber,
      UserId: this.currentUserId,
      RoleId: 3,
    };
    this.userService.phoneExists(model)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((result: any) => {
        if (result?.data) {
          this.alertService.error('Phone number already exists.');
          return;
        } else {
          this.updateProfile();
        }
      });
  }

  updateProfile() {
    const model = {
      id: this.currentUserId,
      name: {
        firstName: this.profileForm.value.name.firstName,
        lastName: this.profileForm.value.name.lastName,
      },
      gender: this.profileForm.value.gender,
      email: this.profileForm.value.email,
      phoneNumber: this.profileForm.value.phoneNumber,
      dateOfBirthday: this.profileForm.value.dateOfBirth ? format(new Date(this.profileForm.value.dateOfBirth), DEFAULT_DATE_ISO) : null,
      anniversaryDate: this.profileForm.value.anniversaryDate ? format(new Date(this.profileForm.value.anniversaryDate), DEFAULT_DATE_ISO) : null,
      preference: this.userDetail.preference,
      otherInfo: this.userDetail.otherInfo,
      featureNote: this.userDetail.featureNote,
      IsAdmin: false,
      isOptedForTextMessages: this.profileForm.value.isOptedForTextMessages ,
    };
    this.userService.updateUserprofile(model)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((res: any) => {
        if (res?.data) {
          this.alertService.success('Profile successfully updated.');

          this.store$.dispatch(GetProfile({ params: this.currentUserId }));
        }
      });
  }

  get control() {
    return this.profileForm.controls;
  }
  get namecontrol() {
    return (this.profileForm.get('name') as FormGroup).controls;
  }
  get passwordcontrol() {
    return (this.profileForm.get('password') as FormGroup).controls;
  }

  onFileChange(event: any): void {
    if (event.target.files && event.target.files[0]) {
      const file = event.target.files[0];
      const reader = new FileReader();
      const filesAmount = event.target.files.length;
      const img = new Image();
      img.src = window.URL.createObjectURL(file);
      reader.readAsDataURL(file);
      this.tempFileData.name = file.name;
      this.tempFileData.type = file.type;
      reader.onload = (e: any) => {
        setTimeout(() => {
          const width = img.naturalWidth;
          const height = img.naturalHeight;
          if (width < 50) {
            // this.alertService.error("Minimum image width should be 50px");
            return;
          } else {
            this.orignalImage = event;
            // const data: any = {
            //   orignalImage: this.orignalImage,
            //   name: this.tempFileData.name,
            //   type: this.tempFileData.type,
            //   webkitRelativePath: this.tempFileData.webkitRelativePath,
            //   file: event,
            // }
            for (let i = 0; i < event.target.files.length; i++) {
              const fSize = event.target.files[i].size;
              this.calculateFilesize = Math.round(fSize / 1024);
            }
            // this.openModal(template);
            this.profileImageCropModal.openModal();
          }
        }, 500)
      }
    }
  }

  imageCropped(event: ImageCroppedEvent) {
    this.croppedImage = event.base64;
    //this.userImage = this.croppedImage;
  }

  uploadImageMedia(fileData: any): void {
    this.mediaService.uploadImages(fileData)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((result: any) => {
        if (result.data != null) {
          this.fileModel = result.data;
          const model = {
            CustomerId: EMPTY_GUID,
            FileModel: this.fileModel
          };
          this.userService.uploadProfileImage(model)
            .pipe(takeUntil(this.ngUnsubscribe$))
            .subscribe((output) => {
              this.tokenService.SetUserAvatar(output?.data?.output);
              this.store$.dispatch(SetProfilePicture({ url: output?.data?.output || '' }));
            });
        }
      });
  }

  confirmImageCropped(): void {
    // eslint-disable-next-line @typescript-eslint/no-this-alias
    const that = this;
    const file = that.dataURLtoFile(that.croppedImage, that.tempFileData.name);
    new Compressor(file, {
      quality: 0.6,
      convertSize: 100000,
      convertTypes: ['image/png'],
      success(result) {
        const fileObj = new File([result], `${file.name}`, { type: result.type });
        that.uploadImageMedia(fileObj);
        const reader = new FileReader();
        reader.readAsDataURL(result);
        reader.onloadend = (e: any) => {
          that.userImage = reader.result;
          // that.hasImageFound = true;
          // that.fileDataInfo.name = fileObj.name;
          // that.fileDataInfo.size = fileObj.size;
          // that.bsModalRef.hide();
          that.profileImageCropModal.closeModal();
          that.cdr.detectChanges();
        };
      }, error(err: any) {
        // that.alertService.error(err.message);
        // that.bsModalRef.hide();
      },
    });
  }

  removeUploadedFile() {
    this.userService.removeUserProfileImage()
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((result) => {
        if (this.userImage == './assets/images/default/profile.png') {
          this.alertService.error("The default image cannot be removed");
          return
        }
        if (result) {
          this.userImage = './assets/images/default/profile.png';
          this.tokenService.SetUserAvatar('./assets/images/default/profile.png');
          this.store$.dispatch(SetProfilePicture({ url: '' }));
          // localStorage.removeItem('UserAvatar');
          this.localStorageService.removeData("UserAvatar");
          this.alertService.success('Profile Picture has been removed successfully!')
        }
      });
  }

  dataURLtoFile(dataurl: any, filename: any) {
    const splitName = filename.split('.');
    const arr = dataurl.split(','), mime = arr[0].match(/:(.*?);/)[1], bstr = atob(arr[1]);
    let n = bstr.length;
    const u8arr = new Uint8Array(n);
    while (n--) {
      u8arr[n] = bstr.charCodeAt(n);
    }
    const fileExtension = mime.split('/');
    return new File([u8arr], `${splitName[0]}.${fileExtension[1]}`, { type: mime });
  }

  onCalendarDropdownOpen(type: number) {
    if (type === 1) { this.isDOBCalendarDropdownVisible = true; }
    else if (type === 2) {
      this.isADCalendarDropdownVisible = true;
    }
  }

  onCalendarDropdownClose(type: number): void {
    if (type === 1) { this.isDOBCalendarDropdownVisible = false; }
    else if (type === 2) {
      this.isADCalendarDropdownVisible = false;
    }
  }

  clearDate(num: number) {
    if (num === 1) {
      this.selectedDOB=null;
      this.profileForm.get('dateOfBirth')?.setValue(null);
    }
    else if (num === 2) {
      this.selectedAD=null;
      this.profileForm.get('anniversaryDate')?.setValue(null);
    }
  }

  onSelectDateofBirth(event: any) {
    if (event) {
      this.selectedDOB=new Date(event.date);
      this.profileForm.get('dateOfBirth')?.patchValue(format(new Date(event.date), DEFAULT_DATE_MONTH_DAY_YEAR));
      this.onCalendarDropdownClose(1);
    }
  }

  onSelectAnniversaryDate(event: any) {
    if (event) {
      this.selectedAD=new Date(event.date);
      this.profileForm.get('anniversaryDate')?.patchValue(format(new Date(event.date), DEFAULT_DATE_MONTH_DAY_YEAR));
      this.onCalendarDropdownClose(2);
    }
  }

  onSubmit(): void {
    this.profileForm.markAllAsTouched();
    if (this.profileForm.invalid) {
      return;
    }
  }

  ngOnDestroy(): void {
    this.ngUnsubscribe$.next(true);
    this.ngUnsubscribe$.complete();
  }

}
