import { CommonModule } from '@angular/common';
import {
  Component,
  Input,
  ViewChild,
  ElementRef,
  AfterViewInit,
  OnChanges,
  SimpleChanges,
} from '@angular/core';
import { ReviewService } from '@cookingenie/utility';
import { StarRatingComponent } from '../star-rating/star-rating.component';
import { ProgressBarComponent } from '../progress-bar/progress-bar.component';
import { AdminStarRatingComponent } from '../star-rating/admin-star-rating.component';
@Component({
  selector: 'app-review-graph',
  standalone: true,
  imports: [CommonModule, StarRatingComponent,ProgressBarComponent,AdminStarRatingComponent],
  templateUrl: './review-graph.component.html',
  styleUrls: ['./review-graph.component.scss'],
})
export class ReviewGraphComponent implements OnChanges, AfterViewInit {
  @Input() updateData: boolean;
  @Input() InputGenieId: any;
  public totalReview: number = 0;
  public avgRating=0; 
  public reviewGrowth:number;
  public rating:number[]=[];
  public colorScheme=['#454F33','#77BE6C','#F8B743','#F8D85A','#F24E4E'];
  public isLoading=false;
  @ViewChild('barChartCanvas') barChartCanvas: ElementRef<HTMLCanvasElement>;


  constructor(private reviewService: ReviewService) {}

  ngOnChanges(changes: SimpleChanges) {
    if (changes['updateData'] && this.updateData) {
      this.fetchAndDrawChartData();
      this.updateData = false;
    }
  }

  ngAfterViewInit() {
    this.fetchAndDrawChartData();
  }

  fetchAndDrawChartData() {    
    
    this.isLoading=false;
    this.reviewService
      .getReviewsGraphData(this.InputGenieId)
      .subscribe((result) => {
        if (result?.data) {
          this.rating=Object.values(result?.data?.starRating);
          this.totalReview = result.data.totalCount;
          this.avgRating = result.data.avgRating;
          this.reviewGrowth=result?.data?.reviewGrowth.reviewGrowth;
          this.isLoading=true;
        }
      });
  }

  
  get starValues(): number[] {
    if(this.totalReview==0){
      return this.rating;
    }
    return this.rating.map(val => (val / this.totalReview)*100);
  }


 
}
