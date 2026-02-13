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
}
