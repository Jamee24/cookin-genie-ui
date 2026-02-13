/* eslint-disable @typescript-eslint/no-explicit-any */
import { Component, Input, OnDestroy, OnInit, ViewEncapsulation } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { selectUserData } from '@cookingenie/data-store';
import { ToastrService } from '@cookingenie/toastr';
import { OrderService, PLATFORM_TYPE, PostOrderReview, ReviewOrderService, Reviews, TokenService } from '@cookingenie/utility';
import { Store } from '@ngrx/store';
import { Subject, takeUntil } from 'rxjs';

@Component({
  selector: 'cg-order-review',
  templateUrl: './order-review.component.html',
  styleUrls: ['./order-review.component.scss'],
  encapsulation: ViewEncapsulation.None,
})
export class OrderReviewComponent implements OnInit, OnDestroy {

  @Input() orderId = '';
  public orderReviewForm!: FormGroup;
  public platformReviewForm!: FormGroup;
  public userId = '';
  public buttonText = "Save & Next";
  public orderItemData: any = null;
  public reviewGiven = false;
  public activeStep = PLATFORM_TYPE.Order;
  public reviewData = {} as Reviews;
  public platformType = PLATFORM_TYPE;
  public isLoading = true;
  public isLoadingForm = true;
  private readonly ngUnsubscribe$ = new Subject();

  constructor(
    private readonly fb: FormBuilder,
    private readonly activatedRoute: ActivatedRoute,
    private readonly router: Router,
    private readonly reviewOrderService: ReviewOrderService,
    private readonly alertservice: ToastrService,
    private readonly orderService: OrderService,
    private readonly tokenService: TokenService,
    private readonly store$: Store,
  ) {
    this.activatedRoute.params
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((param) => {
        this.orderId = param['orderId'];
      });

    this.store$.select(selectUserData).subscribe({
      next: user => {
        if (user) {
          this.userId = user.userId;
        }
      }
    });
  }

  ngOnInit(): void {
    this.getOrderDetail();
    this.getReview();
  }

  get stepperTitle(): string {
    return this.activeStep === this.platformType.CookinGenie ? 'CookinGenie: Rate Your Journey' : 'Rate Chef: Share Your Experience'
  }

  getOrderDetail(): void {
    this.orderService.getOrderDetailPublic(this.orderId)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((result: any) => {
        if (result?.data) {
          this.orderItemData = result?.data;
        }
      })
  }

  getReview() {
    this.reviewOrderService.getOrderReview(this.orderId)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe(res => {
        if (res?.data) {
          this.reviewData = res.data;
          this.isLoading = false;
          this.initOrderReviewForm();
          if (this.reviewData.isPlatformReviewed) {
            this.buttonText = "Save"
          }
        }
      });
  }

  initOrderReviewForm(): void {
    this.isLoadingForm = true;
    this.orderReviewForm = this.fb.group({
      reviewQuestionResponse: this.fb.array([]),
    });
    setTimeout(() => {
      this.isLoadingForm = false;
    }, 500);
  }
  initPlatformReviewForm(): void {
    this.isLoadingForm = true;
    this.platformReviewForm = this.fb.group({
      reviewQuestionResponse: this.fb.array([]),
    });
    setTimeout(() => {
      this.isLoadingForm = false;
    }, 500);
  }

  onSubmit(): void {
    if (this.activeStep === this.platformType.Order) {
      this.handleSubmitOrderReview();
    } else {
      this.handleSubmitPlatformReview();
    }
  }

  handleSubmitOrderReview(): void {
    if (this.orderReviewForm.invalid) {
      this.orderReviewForm.markAllAsTouched();
    } else if (this.reviewData.isOrderReviewed && this.reviewData.isPlatformReviewed) {
      this.goBack();
    } else if (this.reviewData.isOrderReviewed && !this.reviewData.isPlatformReviewed) {
      this.goToStep(this.platformType.CookinGenie);
    } else {
      this.saveOrderReviews();
    }
  }

  handleSubmitPlatformReview(): void {
    if (this.platformReviewForm.invalid) {
      this.platformReviewForm.markAllAsTouched();
    } else {
      this.savePlatformReview();
    }
  }

  saveOrderReviews(): void {
    this.isLoadingForm = true;
    const payload = {
      orderId: this.orderId,
      userId: this.userId,
      orderNo: this.orderItemData.orderNo,
      reviewQuestionResponse: this.orderReviewForm.value.reviewQuestionResponse,
    } as PostOrderReview;
    this.reviewOrderService.saveOrderReview(payload).pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe({
        next: res => {
          if (res) {
            this.alertservice.success('Order review added successfully');
            this.reviewData.isOrderReviewed = true;
            this.reviewData.orderReview = [...this.orderReviewForm.value.reviewQuestionResponse];
            if (this.reviewData.isPlatformReviewed) {
              this.goBack();
            } else {
              this.goToStep(this.platformType.CookinGenie);
            }
          }
        }, error: () => {
          this.alertservice.error('Something went wrong.')
        }
      });
  }

  savePlatformReview(): void {
    const payload = {
      orderId: this.orderId,
      userId: this.userId,
      orderNo: this.orderItemData.orderNo,
      reviewQuestionResponse: this.platformReviewForm.value.reviewQuestionResponse,
    } as PostOrderReview;
    this.reviewOrderService.savePlatformReview(payload).pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe({
        next: res => {
          if (res) {
            this.alertservice.success('CookinGenie review added successfully');
            this.reviewData.isPlatformReviewed = true;
            this.goBack();
          }
        }, error: () => {
          this.alertservice.error('Something went wrong.')
        }
      });
  }

  goBack(): void {
    if (this.activeStep === this.platformType.CookinGenie && !this.reviewData.isPlatformReviewed) {
      this.goToStep(this.platformType.Order);
    } else {
      this.exit();
    }
  }

  exit(): void {
    if (this.tokenService.getLoggedInExists()) {
      this.router.navigate(['/user/orders']);
    } else {
      this.router.navigate(['/']);
    }
  }

  goToStep(step: number): void {
    this.activeStep = step;
    if (this.activeStep === this.platformType.CookinGenie) {
      this.buttonText = 'Save';
      this.initPlatformReviewForm();
    } else {
      this.buttonText = 'Save & Next';
      this.initOrderReviewForm();
    }
  }

  skip(): void {
    if (this.activeStep === this.platformType.Order && !this.reviewData.isPlatformReviewed) {
      this.goToStep(this.platformType.CookinGenie);
    } else {
      this.exit();
    }
  }

  ngOnDestroy(): void {
    this.ngUnsubscribe$.next(true);
    this.ngUnsubscribe$.complete();
  }
}
