import { CommonModule } from '@angular/common';
import {
  Component,
  OnInit,
  Output,
  Input,
  EventEmitter,
  OnDestroy,
  OnChanges,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Subject, takeUntil, debounceTime, distinctUntilChanged } from 'rxjs';

@Component({
  selector: 'app-search-box',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './search-box.component.html',
  styleUrls: ['./search-box.component.scss'],
})
export class SearchBoxComponent implements OnInit, OnChanges, OnDestroy {
  @Input() placeholder = '';
  @Input() initialValue = '';
  @Input() styles: any;
  CustomerSearch = '';
  @Output() customerSearch = new EventEmitter<string>();
  public searchQueryChanged: Subject<string> = new Subject<string>();
  public ngUnsubscribe$ = new Subject();

  ngOnInit() {
    this.searchQueryChanged
      .pipe(
        debounceTime(1000),
        distinctUntilChanged(),
        takeUntil(this.ngUnsubscribe$)
      )
      .subscribe((res) => {
        this.customerSearch.emit(res);
      });
  }

  ngOnChanges() {
    this.CustomerSearch = this.initialValue;
  }

  emitCustomerSearch(event: any): void {
    this.CustomerSearch = event;
    this.searchQueryChanged.next(event);
  }

  // DESTROY EVENT
  ngOnDestroy(): void {
    this.ngUnsubscribe$.next(true);
    this.ngUnsubscribe$.complete();
  }
}
