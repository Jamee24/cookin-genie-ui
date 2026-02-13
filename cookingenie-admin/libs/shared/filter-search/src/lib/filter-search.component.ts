import { Component, EventEmitter, Input, OnDestroy, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Subject, debounceTime, distinctUntilChanged, takeUntil } from 'rxjs';

@Component({
  selector: 'app-filter-search',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './filter-search.component.html',
  styleUrl: './filter-search.component.scss',
})
export class FilterSearchComponent implements OnDestroy {
  @Input() class = 'form-control';
  @Input() placeholder = 'Search';
  @Input() name = 'search';
  @Output() emitSearchValue = new EventEmitter<string>();
  public value = '';
  public isClearable = false;
  private searchOptionUpdate = new Subject<string>();
  private ngUnsubscribe$ = new Subject();

  constructor() {
    this.searchOptionUpdate.pipe(debounceTime(600), distinctUntilChanged(), takeUntil(this.ngUnsubscribe$)).subscribe(res => {
      if (!res || res.length > 2) {
        this.emitSearchValue.emit(res);
        this.isClearable = !res ? false : true
      }
    });
  }

  handleSearch(val: string): void {
    if (!val) {
      this.isClearable = false;
    }
    this.searchOptionUpdate.next(val);
  }

  clear(): void {
    this.isClearable = false;
    this.value = '';
    this.emitSearchValue.emit('');
  }

  clearSearchValue(): void {
    this.isClearable = false;
    this.value = '';
    this.searchOptionUpdate.next('');
  }

  ngOnDestroy(): void {
      this.ngUnsubscribe$.next(true);
      this.ngUnsubscribe$.complete();
  }
}
