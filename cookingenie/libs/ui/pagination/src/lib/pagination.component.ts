import { DefaultPageSize } from '@cookingenie/utility';
import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IconsComponent } from '@cookingenie/icons';
import { ButtonModule } from '@cookingenie/button';

@Component({
  selector: 'cg-pagination',
  standalone: true,
  imports: [CommonModule, IconsComponent, ButtonModule],
  templateUrl: './pagination.component.html',
  styleUrls: ['./pagination.component.scss'],
})
export class PaginationComponent implements OnInit, OnChanges {

  @Input() totalRecords = 0;
  @Input() pageSize = DefaultPageSize;
  @Input() currentPage = 1;
  @Input() perPage = DefaultPageSize;

  @Output() pageChanged = new EventEmitter<number>()

  public totalPages: any[] = [];

  ngOnInit(): void {
    this.totalPages = new Array(Math.ceil(this.totalRecords / this.pageSize));
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes) {
      this.totalPages = new Array(Math.ceil(this.totalRecords / this.pageSize));
    }
  }

  selectPageNumber(pageNumber: number) {
    this.currentPage = pageNumber;
    this.pageChanged.emit(pageNumber);
  }

  prevPage(): void {
    const previousPage = this.currentPage - 1;
    previousPage >= 1 && this.selectPageNumber(previousPage);
  }

  nextPage(): void {
    const nextPage = this.currentPage + 1;
    nextPage <= this.totalPages.length && this.selectPageNumber(nextPage);
  }
}
