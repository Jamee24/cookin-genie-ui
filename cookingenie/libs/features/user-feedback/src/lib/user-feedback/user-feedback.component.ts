import { Component, OnInit } from '@angular/core';
import { FeedBackService } from '../feedback.service';
import { Store, select } from '@ngrx/store';
import { selectUserData } from '@cookingenie/data-store';
import { Router } from '@angular/router';
import { getFormattedGenieName } from '@cookingenie/utility';

@Component({
  selector: 'cg-user-feedback',
  templateUrl: './user-feedback.component.html',
  styleUrls: ['./user-feedback.component.scss'],
})
export class UserFeedbackComponent implements OnInit {

  public userId = '';
  public reviews: any[] = [];

  constructor(
    private store$: Store,
    private feedbackService: FeedBackService,
    private router: Router,
  ) { }

  ngOnInit(): void {
    this.store$.pipe(select(selectUserData)).subscribe(res => {
      if (res) {
        this.userId = res.userId;
        this.feedback();
      }
    });
  }

  viewOrder(data: any): void {
    this.router.navigate(['/user/orders/', data.orderId]);
  }

  viewMenu(data: any): void {
    // this.router.navigate(['explore/chef/', data.genieId]);
    this.router.navigate(['/genie', getFormattedGenieName(data.genieName), data.genieId]);
  }

  feedback(): void {
    const model = {
      userid: this.userId,
      page: 1,
      perPage: 10,
    }
    this.feedbackService.CustomerFeedback(model).subscribe((res) => {
      this.reviews = res.data.collection;
      // this.detail = res;
      // this.data = this.detail.collection;
      // for (var i in this.detail.collection) {
      //   this.detail.collection[i].dayDifference = ((new Date().getTime() - new Date(this.detail.collection[i].reviewDate).getTime()) / (3600000 * 24)).toFixed(0)
      // }
    })
  }
}
