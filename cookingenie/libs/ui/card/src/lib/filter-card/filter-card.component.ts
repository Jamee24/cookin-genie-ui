import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output, TrackByFunction } from '@angular/core';
import { CommonModule } from '@angular/common';
import { trigger, state, style, transition, animate } from '@angular/animations';

import { TagClickEvent, ToggleTagComponent } from '@cookingenie/tag';
import { IconsComponent } from '@cookingenie/icons';
import { BadgeComponent } from '@cookingenie/badge';
import { CalendarComponent } from '@cookingenie/calendar';
import { CalendarSelectionModal, ClickOutsideDirective, Filter, FilterCategory, FilterLayoutStyle, SelectedFilters, deepClone } from '@cookingenie/utility';
import { ButtonModule } from '@cookingenie/button';
import { CheckboxComponent, CheckboxGroupComponent } from '@cookingenie/forms';

export interface FilterChangeEvent {
  categoryId: string;
  optionId: string;
  isSelected: boolean;
}

@Component({
  selector: 'cg-filter-card',
  standalone: true,
  imports: [
    CommonModule,
    ToggleTagComponent,
    IconsComponent,
    BadgeComponent,
    CalendarComponent,
    ButtonModule,
    CheckboxComponent,
    CheckboxGroupComponent,
    ClickOutsideDirective,
  ],
  templateUrl: './filter-card.component.html',
  styles: [],
  changeDetection: ChangeDetectionStrategy.OnPush,
  animations: [
    trigger('rotatedState', [
      state('up', style({ transform: 'rotate(0)' })),
      state('down', style({ transform: 'rotate(-180deg)' })),
      transition('down => up', animate('100ms ease-out')),
      transition('up => down', animate('100ms ease-in'))
    ])
  ]
})
export class FilterCardComponent {
  @Input() filterStyleType: FilterLayoutStyle = 'default';
  @Input() set filters(filters: FilterCategory[]) {
    this.filterCategories = deepClone(filters);
  };
  @Input() set selectedFilters(selection: SelectedFilters) {
    this.filtersSelection = selection;
  };
  @Input() selectable = true;
  @Input() allCheckboxDisabled = false;
  @Output() filterChanged = new EventEmitter<FilterChangeEvent>();
  @Output() filterCleared = new EventEmitter<string>();
  public dropdownFlag = -1;

  filterCategories: FilterCategory[] = [];
  filtersSelection!: SelectedFilters;

  trackByCategoryId: TrackByFunction<FilterCategory> = (index, category) => category.id;
  trackByFilterId: TrackByFunction<Filter> = (index, filter) => filter.id;

  filterClicked(filterTag: TagClickEvent, category: FilterCategory): void {
    this.filterChanged.emit({
      categoryId: category.id,
      optionId: filterTag.id.toString(),
      isSelected: filterTag.isSelected
    });
  }

  filterCheckboxChanges(value: string, category: FilterCategory): void {
    this.allCheckboxDisabled = true;
    const filterObj = this.getFilterObj(value, category);
    const obj = {
      id: filterObj?.id,
      label: filterObj?.name,
      isSelected: filterObj?.isSelected ? false : true,
    } as TagClickEvent;
    this.filterClicked(obj, category);
  }

  getFilterObj(value: string, category: FilterCategory) {
    return category.options?.find(x => x.id === value);
  }

  dateSelected(ev: CalendarSelectionModal, categoryId: string): void {
    this.filterChanged.emit({
      categoryId,
      optionId: ev.date.toString(),
      isSelected: true
    });
  }

  openDropdown(index: number): void {
    this.dropdownFlag = index !== this.dropdownFlag ? index : -1;
  }

  closeAllDropdown(): void {
    this.dropdownFlag = -1;
  }

  clearFilter(category: FilterCategory): void {
    this.filterCleared.emit(category.id);
  }

  getName(name: string) {
    return name.trim().split(' ').join('-').toLowerCase();
  }
}
