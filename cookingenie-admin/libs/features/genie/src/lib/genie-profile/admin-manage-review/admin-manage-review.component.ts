import { Component, OnInit, EventEmitter, Output, Input, OnDestroy } from '@angular/core';
import { FormGroup, FormBuilder, FormArray } from '@angular/forms';
import { ReviewService, PLATFORM_TYPE, Reviews, PostOrderReview, ReviewQuestionResponse, REVIEW_TYPE, GenieOrderReview } from '@cookingenie/utility';
import { ToastrService } from 'ngx-toastr';
import { Subject, takeUntil } from 'rxjs';
@Component({
  selector: 'app-admin-manage-review',
  templateUrl: './admin-manage-review.component.html',
  styleUrls: ['./admin-manage-review.component.scss'],
})
export class AdminManageReviewComponent implements OnInit, OnDestroy {
  @Input() reviewType = REVIEW_TYPE.View;
  @Input() genieName = '';
  @Input() customerName='';
  @Input() orderNo = 0;
  @Input() orderId = '';
  @Input() genieId = ''
  @Output() emitReviewSubmit = new EventEmitter();
  @Output() emitCloseEvent = new EventEmitter<boolean>();
  public activeStep = PLATFORM_TYPE.Order;
  public reviewData = {} as Reviews;
  public genieReviewData: ReviewQuestionResponse[] = [];
  public platformType = PLATFORM_TYPE;
  public review_type=REVIEW_TYPE;
  public orderReviewForm!: FormGroup;
  public genieReviewForm!: FormGroup;
  public genieReviewImage=[];
  public disableForm=false;
  public callReviewApi=false;  
  public isLoading=true;
  public disableBtn=false;
  private readonly ngUnsubscribe$ = new Subject();

  constructor(
    private alertservice: ToastrService,
    private fb: FormBuilder,
    private reviewService: ReviewService,
  ) { }

  ngOnInit(): void {
    if(this.reviewType=== this.review_type.View){
      this.disableForm=true;
    }
    this.getOrderReview();
    this.getGenieReview();
  }

  initOrderReviewForm(): void {
    this.orderReviewForm = this.fb.group({
      reviewQuestionResponse: this.fb.array([]),
    });
    this.isLoading=false;
  }


  initGenieReviewForm(): void {
    this.genieReviewForm = this.fb.group({
      reviewQuestionResponse: this.fb.array([]),
    });
    this.isLoading=false;
  }

  toggleTab(type: number): void {
    if (this.activeStep === type) return;
    this.isLoading=true;
    this.activeStep = type;
    if (this.activeStep === this.platformType.Order) {
      this.initOrderReviewForm();
    } else {
      this.initGenieReviewForm();
    }
  }

  getOrderReview(): void {
    this.reviewService.getAdminOrderReview(this.orderId)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe(res => {
        if (res?.data) {
          this.reviewData = res.data;
          this.initOrderReviewForm();
        }
      });
  }

  getGenieReview():void{
    this.reviewService.getGenieOrderReview(this.orderId)
    .pipe(takeUntil(this.ngUnsubscribe$))
    .subscribe(res=>{
      if(res?.data){
        this.genieReviewData=res?.data?.questions;
        this.genieReviewImage=res?.data?.images;
        this.initGenieReviewForm();
        }
    })
  }

  handleSubmit(): void {
    if(this.reviewType=== this.review_type.View){
      this.disableForm=false;
      this.reviewType= this.review_type.Edit;
      return;
    }
    this.disableBtn=true;
    if (this.activeStep === this.platformType.Order) {
      this.handleSubmitOrderReview();
    }
    else{
      this.handleSubmitGenieReview();
    }
  }

  handleSubmitOrderReview(): void {
    if (this.orderReviewForm.invalid) {
      this.orderReviewForm.markAllAsTouched();
      this.disableBtn=false;
    } else {
      this.saveOrderReviews();
    }
  }

  saveOrderReviews(): void {
    const payload = {
      orderId: this.orderId,
      userId: this.genieId,
      orderNo: this.orderNo,
      reviewQuestionResponse: this.orderReviewForm.value.reviewQuestionResponse,
    } as PostOrderReview;
    this.reviewService.saveOrderReview(payload).pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe({
        next: res => {
          if (res) {
            const type=this.reviewType===1?'updated':'added';
            this.alertservice.success('Order review '+type+' successfully');
            this.reviewData.orderReview = [...this.orderReviewForm.value.reviewQuestionResponse];            
            this.callReviewApi=true;
            this.disableBtn=false;
            this.toggleTab(this.platformType.Genie);
          }
        }, error: () => {
          this.disableBtn=false;
          this.alertservice.error('Something went wrong.')
        }
      });
  }

  saveGenieOrderReviews(): void {
    const payload = {
      images:this.genieReviewImage,
      questions: this.genieReviewForm.value.reviewQuestionResponse,
    } as GenieOrderReview;
    this.reviewService.saveGenieOrderReview(this.orderId,payload).pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe({
        next: res => {
          if (res) {
            const type=this.reviewType===1?'updated':'added';
            this.alertservice.success('Genie review '+type+' successfully');
            this.genieReviewData = [...this.genieReviewForm.value.reviewQuestionResponse];            
            this.callReviewApi=true;
            this.disableBtn=false;
            this.closeSidebar();
          }
        }, error: () => {
          this.disableBtn=false;
          this.alertservice.error('Something went wrong.')
        }
      });
  }
  handleSubmitGenieReview(): void {
    if (this.genieReviewForm.invalid) {
      this.genieReviewForm.markAllAsTouched();
      this.disableBtn=false;
    } else {
      this.saveGenieOrderReviews();
    }
  }

  closeSidebar(): void {
    this.emitCloseEvent.emit(this.callReviewApi);
  }
  onEmitOrderImages(event:any){
    this.genieReviewImage=event;
  }

  ngOnDestroy(): void {
    this.ngUnsubscribe$.next(true);
    this.ngUnsubscribe$.complete();
  }
}
