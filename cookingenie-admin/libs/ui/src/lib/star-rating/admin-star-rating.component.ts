import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-admin-star-rating',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './admin-star-rating.component.html',
  styleUrls: ['./star-rating.component.scss'],
})
export class AdminStarRatingComponent implements OnInit {
  @Input() ratingStar:number;
  @Input() maxRating = 5;
  @Input() readyOnly = false;
  @Output() ratingChange = new EventEmitter<number>();
  @Input() prefix='';

  stars: boolean[] = [];  
  roundedRating = 0;
  fullStars = 0;
  isHalfStar = false;

  ngOnInit() {
    this.stars = Array(this.maxRating).fill(false);
    this.updateStars();
  }

  updateStars() {
    // this.stars = Array.from({ length: this.maxRating }, (_, index) => index < this.ratingStar);
    const roundedRating = this.roundToNearestHalf(this.ratingStar);
    this.fullStars = Math.floor(roundedRating);
    this.isHalfStar = (roundedRating % 1) === 0.5;
  }

  roundToNearestHalf(value: number): number {
    return Math.round(value * 2) / 2;
  }

  rate(value: number) {
    if (value !== this.ratingStar) {
      this.ratingStar = value; 
      this.updateStars(); 
      this.ratingChange.emit(this.ratingStar); 
    }
  }
}
