import { CommonModule } from '@angular/common';
import { Component, OnInit, Input, AfterContentChecked } from '@angular/core';

@Component({
  selector: 'app-star-rating',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './star-rating.component.html',
  styleUrls: ['./star-rating.component.scss'],
})
export class StarRatingComponent implements OnInit, AfterContentChecked {
  @Input('ratingStar') _ratingStar: number = 0;
  @Input('placement') _placement: boolean = true;
  completionPercent: number;
  startWidth: string;
  constructor() {}

  ngOnInit(): void {}
  ngAfterContentChecked(): void {
    this.completionPercent = (+this._ratingStar / 5) * 100;
    // this.startWidth = `${(Math.round(this.completionPercent / 10) * 10)}%`;
    this.startWidth = this.completionPercent.toString() + '%';
  }
}
