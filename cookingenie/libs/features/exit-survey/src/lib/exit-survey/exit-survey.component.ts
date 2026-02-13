import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Component, EventEmitter, OnDestroy, OnInit, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CG_REGEX, SURVEY_QUESTIONNAIRES, SurveyService } from '@cookingenie/utility';
import { IconsComponent } from '@cookingenie/icons';
import { ButtonModule } from '@cookingenie/button';
import { Subject, filter, map, startWith, takeUntil } from 'rxjs';
import { DeviceDetectorService } from 'ngx-device-detector';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import { Store, select } from '@ngrx/store';
import { selectUserData } from '@cookingenie/data-store';
import { PositiionType, ToastrService } from '@cookingenie/toastr';

@Component({
  selector: 'cg-exit-survey',
  standalone: true,
  imports: [CommonModule, IconsComponent, ButtonModule, ReactiveFormsModule],
  templateUrl: './exit-survey.component.html',
  styleUrls: ['./exit-survey.component.scss'],
})
export class ExitSurveyComponent implements OnInit, OnDestroy {

  @Output() emitCloseModal = new EventEmitter<boolean>();
  public surveyQuestionnaires: any[] = SURVEY_QUESTIONNAIRES;
  public browser = '';
  public device = '';
  public ipAddress = '';
  public pageName = '';
  public buttonText = 'Submit';
  public userEmail = '';
  public isValidEmail = true;
  public isUserLoggedin = false;
  public form!: FormGroup;
  public ngUnsubscribe$ = new Subject();

  constructor(
    private deviceService: DeviceDetectorService,
    private router: Router,
    private activatedRoute: ActivatedRoute,
    private store$: Store,
    private _alertService: ToastrService,
    private surveyService: SurveyService,
    private fb: FormBuilder,
  ) {
    this.browser = this.deviceService.browser;
    if (this.deviceService.isMobile()) {
      this.device = 'Mobile';
    } else if (this.deviceService.isTablet()) {
      this.device = 'Tablet';
    } else if (this.deviceService.isDesktop()) {
      this.device = 'Desktop';
    }

    this.router.events.pipe(startWith(new NavigationEnd(0, '/', '/')),
      filter(event => event instanceof NavigationEnd),
      map(() => {
        let child = this.activatedRoute.firstChild;
        while (child) {
          if (child.firstChild) {
            child = child.firstChild;
          } else if (child.snapshot.data) {
            return child.snapshot.data;
          } else {
            return null;
          }
        }
        return null;
      })
    ).subscribe((data: any) => {
      if (data && data['PageName']) {
        this.pageName = data['PageName'];
      }
    });
  }

  ngOnInit(): void {
    this.initForm();
    this.store$.pipe(select(selectUserData)).subscribe(res => {
      if (res) {
        this.userEmail = res.email;
        if (this.userEmail) {
          this.isUserLoggedin = true;
        }
      }
    });
  }

  get control() {
    return this.form.controls;
  }
  initForm(): void {
    this.form = this.fb.group({
      email: ['', [Validators.required, Validators.pattern(CG_REGEX.email)]]
    })
  }

  // onEnterEmail() {
  //   if (this.userEmail != '') {
  //     const re = /^[a-zA-Z0-9.!#$%&'*+\w/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$|(\d{10})$/;
  //     this.isValidEmail = re.test(String(this.userEmail).toLowerCase());
  //   }
  // }

  // submit(): void {
  //   if (this.userEmail) {
  //     const re = /^[a-zA-Z0-9.!#$%&'*+\w/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$|(\d{10})$/;
  //     this.isValidEmail = re.test(String(this.userEmail).toLowerCase());
  //   }
  //   if (this.isValidEmail) {
  //     this.buttonText = 'Please Wait';
  //     const filterResult = this.surveyQuestionnaires.filter(u => u.selected == true);
  //     if (filterResult.length <= 0) {
  //       this._alertService.error("Please choose atleast one option", '', PositiionType.TopRight);
  //       this.buttonText = 'Submit';
  //       return;
  //     }
  //     if (this.surveyQuestionnaires.filter(u => u.id == 8 && u.selected == true)) {
  //       const others = this.surveyQuestionnaires.filter(u => u.id == 8 && u.selected == true);
  //       if (others.length > 0 && others[0].children[0].value == "") {
  //         this._alertService.error("Please type your message in other section", '', PositiionType.TopRight);
  //         this.buttonText = 'Submit';
  //         return;
  //       }
  //     }
  //     const response = JSON.stringify(filterResult);
  //     const model = {
  //       ExitPage: this.pageName,
  //       IpAddress: this.ipAddress,
  //       Broswer: this.browser,
  //       Device: this.device,
  //       SurveyDate: null,
  //       UserResponse: response,
  //       UserEmail: this.userEmail,
  //       // UserId: this.userId
  //     };
  //     this.surveyService.insertExitSurveyUserResponse(model)
  //       .pipe(takeUntil(this.ngUnsubscribe$))
  //       .subscribe(result => {
  //         this._alertService.success("Thank you for your valuable feedback and time.", '', PositiionType.TopRight);
  //         this.closeModal();
  //       })
  //   }
  // }

  closeModal(): void {
    this.emitCloseModal.emit(true);
  }

  handleSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    } else {
      this.surveyService.getExitCouponDiscount(this.control['email'].value).pipe(takeUntil(this.ngUnsubscribe$)).subscribe({
        next: res => {
          if (res && res.data) {
            this._alertService.success("Discount coupon sent to " + this.control['email'].value);
            this.closeModal();
          }
        }
      })
    }
  }

  ngOnDestroy(): void {
    this.ngUnsubscribe$.next(true);
    this.ngUnsubscribe$.complete();
  }

}
