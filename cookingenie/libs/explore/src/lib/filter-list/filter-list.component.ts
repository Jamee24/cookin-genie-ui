import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'cg-filter-list',
  templateUrl: './filter-list.component.html',
  styleUrls: ['./filter-list.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FilterListComponent {}
