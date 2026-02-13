import {
  Component,
  Input,
  EventEmitter,
  Output,
  OnInit,
  OnChanges,
  SimpleChanges,
} from '@angular/core';
import { IReviewData, PublishReview, REVIEW_TYPE, ReviewService } from '@cookingenie/utility';
import { MatDialog } from '@angular/material/dialog';
import { ToastrService } from 'ngx-toastr';
import { OrderViewSidebarService, DefaultPageSize, SlideInOutAnimation, AdminManagerReviewService } from '@cookingenie/utility';
import { PageChangedEvent } from 'ngx-bootstrap/pagination';

@Component({
  selector: 'app-profile-review',
  templateUrl: './profile-review.component.html',
  styleUrls: ['../profile.scss'],
  animations: [SlideInOutAnimation],
})
export class ProfileReviewComponent implements OnInit, OnChanges {
  @Input() genieId = '';
  @Input() manageGenieTabId: any;
  @Output() orderId = new EventEmitter<any>();
  reviewList = [];
  trFlag = -1;
  trFlag_k = -1;
  orderViewBar = false;
  PageNumber = 1;
  dataList: any;
  paging = { totalRecords: 0 };
  previousPage = 1;
  filter: any = {
    GenieId: null,
    PerPage: DefaultPageSize,
    Page: 1,
    SortBy: '',
    Reverse: false,
  };
  isInProcess: boolean[] = [];
  public hasGraphUpdate = false;
  public hasAdvancePaymentModalVisible = false;
  public requestAdvancePaymentData = null;
  public pagingDisabled = false;
  public review_type=REVIEW_TYPE;
  public reviewType=REVIEW_TYPE.View;
  public reviewData = {} as IReviewData;
  public isOrderReviewSidebar = false;

  constructor(
    private _alertService: ToastrService,
    private orderViewSidebarService: OrderViewSidebarService,
    public dialog: MatDialog,
    private reviewService: ReviewService
  ) {
    this.orderViewSidebarService.orderViewSubjectObs.subscribe(
      (f) => (this.orderViewBar = f.flag)
    );
  }

  ngOnInit() {
    this.getReviews();
    this.filter.GenieId = this.genieId;
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes){
      this.filter.GenieId = this.genieId;
    }
  }

  getReviews() {
    this.reviewService.getReviewList(this.filter).subscribe((result) => {
      this.reviewList = result?.data;
      this.dataList = result?.data;
      this.isInProcess = [];
      this.pagingDisabled = false; 
    });
  }

  openAddEditReviewSidebar(data:IReviewData, type:number) {
    this.reviewType=type;
    this.reviewData = data;
    this.isOrderReviewSidebar = !this.isOrderReviewSidebar;
    document.body.classList.add('overflow-hidden');
  }


  loadPage(num: PageChangedEvent) {
    this.pagingDisabled = true;
    const page = num.page;
    if (page != this.filter.Page) {
      this.previousPage = page;
      this.filter.Page = page;
      this.getReviews();
    }
  }

  viewOrderDetail(customerId:any, orderId:any) {
    this.orderViewSidebarService.toggleEditBar({
      orderId: orderId,
      customerId: customerId,
      flag: true,
    });
  }

  publish(id:string, publishStatus:boolean, index:number): void {
    this.hasGraphUpdate = false;
    this.isInProcess[index] = true;
    const payload:PublishReview={
      orderId:id,
      isPublished:publishStatus
    }
    this.reviewService.PublishOrderReview(payload).subscribe({
      next:(result) => {
      this.isInProcess[index] = false;
      this.getReviews();
      this.hasGraphUpdate = true;
      this.reviewService.ReviewPublishUnPublishBS.next(true);
      if (publishStatus) {
        this._alertService.success('Review successfully published');
      } else {
        this._alertService.success('Review successfully unpublished');
      }
    },error: (err) => {
      if(err?.message?.message){
      this._alertService.error(err?.message?.message);
      this.isInProcess[index] = false;}
    }});
  }

  handleSaveReview(event: any): void {
  }

  closeReviewSidebar(event:boolean): void {
    this.hasGraphUpdate = false;
    if(event){               
      this.getReviews();    
      setTimeout(() => {
        this.hasGraphUpdate = true;
    }); 
    }
    this.isOrderReviewSidebar = false;
    document.body.classList.remove('overflow-hidden');

  }
}
