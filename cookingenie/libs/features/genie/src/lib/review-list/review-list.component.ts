import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { PagingModel } from '@cookingenie/utility';
import { GenieReview } from 'libs/utility/src/interfaces/genie.type';

@Component({
  selector: 'cg-review-list',
  templateUrl: './review-list.component.html',
  styleUrls: ['./review-list.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ReviewListComponent {
  @Input() reviews: GenieReview[] = [];
  @Input() totalRecords = 0;
  @Input() pagingModel: PagingModel | null = null;
  @Input() isLoaded = false;

  @Output() pageChanged = new EventEmitter<number>();

  onPageChanged(page: number): void {
    this.pageChanged.emit(page);
  }

  getInitials(name: string): string {
    const names = name.split(' ')
    let initials = names[0].substring(0, 1).toUpperCase();
    if (names.length > 1) {
        initials += names[names.length - 1].substring(0, 1).toUpperCase();
    }
    return initials;
    // const initials = name.split(' ').map(word => word.charAt(0)).join('').toUpperCase();
    // return initials;
  }

  getRandomBackgroundColor() {
    const primaryColor = "#fb923c";
    const alternativeColors = [ "#F6C8B1", "#ff7e47", "#ef6125", "#f97316", "#fb923c" ];
    const randomColor = alternativeColors[Math.floor(Math.random() * alternativeColors.length)];
    return randomColor !== primaryColor ? randomColor : primaryColor;
  }

}
