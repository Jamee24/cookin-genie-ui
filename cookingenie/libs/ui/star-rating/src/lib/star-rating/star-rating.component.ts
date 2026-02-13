import { ChangeDetectionStrategy, Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IconsComponent } from '@cookingenie/icons';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'cg-star-rating',
  standalone: true,
  imports: [CommonModule, IconsComponent, FormsModule, ReactiveFormsModule],
  templateUrl: './star-rating.component.html',
  styleUrls: ['./star-rating.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class StarRatingComponent implements OnInit {
  // @Input() set ratingValue(value: number) {
  //  this.rating = value;
  // }
  // public rating = 0;
  // val = 2;
  // newR = 'new';


  // @Input() rating = 0; // The current rating value
  // @Input() maxRating = 5; // Maximum number of stars
  // @Output() ratingChange = new EventEmitter<number>(); // Emit rating change events

  // stars: boolean[] = [];

  // ngOnInit() {
  //   this.stars = Array(this.maxRating).fill(false);
  // }

  // rate(value: number) {
  //   if (value !== this.rating) {
  //     this.rating = value;
  //     this.ratingChange.emit(this.rating); // Notify parent of the rating change
  //   }
  // }



  @Input() rating = 0;
  @Input() maxRating = 5;
  @Input() roundingMethod: 'nearest' | 'floor' | 'ceil' = 'nearest';
  @Input() readyOnly = false;
  @Output() ratingChange = new EventEmitter<number>();

  stars: boolean[] = [];
  roundedRating = 0;
  fullStars = 0;
  isHalfStar = false;

  ngOnInit() {
    this.stars = Array(this.maxRating).fill(false);
    this.updateStars();
  }

  updateStars() {
    const roundedRating = this.roundToNearestHalf(this.rating);
    this.fullStars = Math.floor(roundedRating);
    this.isHalfStar = (roundedRating % 1) === 0.5;
  }
  roundToNearestHalf(value: number): number {
    return Math.round(value * 2) / 2;
  }

  floorMath(rate: number) {
    return Math.floor(rate)
  }

  ceilMath(rate: number) {
    return Math.ceil(rate)
  }

  rate(value: number) {
    if (value !== this.rating) {
      this.rating = value;
      this.updateStars();
      this.ratingChange.emit(this.rating); // Notify parent of the rating change
    }
  }

}
