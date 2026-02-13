import { Component, OnInit } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { selectUserData } from '@cookingenie/data-store';
import { IReferModel, IReferralEarning, IReferralStatus, IUserReferrals, ReferralService } from '@cookingenie/utility';
import { environment as env } from '@env/environment';
import { Store, select } from '@ngrx/store';
import { Subject, takeUntil } from 'rxjs';
import { Title, Meta } from '@angular/platform-browser';
import { ToastrService } from '@cookingenie/toastr';

@Component({
  selector: 'cg-referrals',
  templateUrl: './referrals.component.html',
  styleUrls: ['./referrals.component.scss'],
})
export class ReferralsComponent implements OnInit {

  public websitePath = '';
  public userReferalCode = "";
  public facebookLink!: string;
  public TwitterLink!: string;
  public WhatsappLink!: string;
  public defaultLink = '';
  public activeStep = 1;
  public currentUserId = '';
  public currentUserEmail = '';
  public model = {} as IReferModel;
  public statsModel = {} as IReferralStatus;
  public referralEarningCollection: IReferralEarning[] = [];
  public referralCollection: IUserReferrals[] = [];
  public paginModel = {
    page: 1,
    perPage: 10,
    fromDate: null,
    toDate: null,
  };
  private ngUnsubscribe$ = new Subject<void>();

  constructor(
    private fb: FormBuilder,
    private store$: Store,
    private referralService: ReferralService,
    private alertService: ToastrService,
    private title: Title,
    private meta: Meta,
  ) {
    this.websitePath = env.webUrl;
  }

  ngOnInit(): void {
    this.store$.pipe(select(selectUserData)).subscribe(res => {
      if (res) {
        this.currentUserId = res.userId;
        this.currentUserEmail = res.email;
        this.getStatus();
        this.getReferralEarningList();
      }
    });
    this.getReferralCode();
    this.getRequestList();
    this.setTitleAndMeta();
  }

  setTitleAndMeta(): void {
    this.title.setTitle("CookingGenie Referral Dashboard – Track & Earn Rewards");
    this.meta.addTag({
      name: 'description',
      content: 'Manage your CookingGenie referrals, track rewards, and invite friends to enjoy home-cooked meals. Access your referral dashboard to start earning today!'
    });
  }

  getStatus(): void {
    this.referralService.GetReferralStatsPublic(this.currentUserId)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((res: any) => {
        this.statsModel = res.data;
      });
  }

  getReferralCode() {
    this.referralService.getReferralCode()
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((res: any) => {
        if (res) {
          this.userReferalCode = res.data;
          if (this.userReferalCode) {
            this.model.referralCode = this.userReferalCode;
            this.facebookLink = this.websitePath + "/home/r/" + this.userReferalCode + "?source=facebook";
            this.TwitterLink = this.websitePath + "/home/r/" + this.userReferalCode + "?source=twitter";
            this.WhatsappLink = this.websitePath + "/home/r/" + this.userReferalCode + "?source=whatsup";
            this.defaultLink = this.websitePath + "/r/" + this.userReferalCode;
          }
        }
      });
  }

  getRequestList(): void {
    this.referralService.GetReferralRequests(this.paginModel)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((res: any) => {
        this.referralCollection = res.data.collection;
      });
  }

  copyReferralLink(link: string): void {
    navigator['clipboard'].writeText(link);
    this.alertService.success('Copied to clipboard successfully!')
  }

  getReferralEarningList(): void {
    const model = {
      Page: this.paginModel.page,
      PerPage: this.paginModel.perPage,
    }
    this.referralService.GetMyEarning(this.currentUserId, model)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((res: any) => {
        this.referralEarningCollection = res.data.collection;
        // if (res.data.collection.length > 0) {
        //   this.totalEarning = res.data.collection[0].totalAmount;
        // }
      });
  }

  updateReferralList(event: any): void {
    this.paginModel.page = 1;
    this.getRequestList();
    this.getReferralEarningList();
    this.getStatus();
  }

  goToStep(num: number): void {
    this.activeStep = num;
  }


}
