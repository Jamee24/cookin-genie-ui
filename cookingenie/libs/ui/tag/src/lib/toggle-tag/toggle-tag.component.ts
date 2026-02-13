import { ChangeDetectionStrategy, Component, EventEmitter, HostBinding, HostListener, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

import { IconsComponent } from '@cookingenie/icons';

export type Position = 'start' | 'end';

const base = 'tw-inline-flex tw-justify-center tw-items-center tw-gap-2 tw-rounded-xl tw-font-medium tw-text-stone-900 tw-border';
const size = 'tw-px-4 tw-py-2 tw-text-[0.875rem] tw-leading-[1.375rem]';
const hover = 'tw-cursor-pointer hover:tw-bg-secondary-900 hover:tw-bg-opacity-5 hover:tw-border-secondary-900'

const themes = ['unselected', 'selected'] as const;
type Theme = typeof themes[number];
const themeClasses: Record<Theme, string> = {
  unselected: 'tw-bg-white tw-border-stone-100',
  selected: 'tw-bg-secondary-900 tw-bg-opacity-5 tw-border-secondary-900'
};

const buildTwClasses = (isSelectedable: boolean, isSelected: boolean, icon?: string, iconPosition?: Position): string => {
  return `
    ${base} 
    ${size} 
    ${themeClasses[isSelected ? 'selected' : 'unselected']} 
    ${isSelectedable ? hover : ''} 
    ${icon && iconPosition === 'end' ? 'tw-row-reverse' : ''}
  `;
};

export interface TagClickEvent {
  id: string | number;
  label: string;
  isSelected: boolean;
}

@Component({
  selector: 'cg-toggle-tag',
  standalone: true,
  imports: [
    CommonModule,
    IconsComponent
  ],
  template:`
    <i-icon *ngIf="icon" [name]="icon" width="tw-w-6" height="tw-h-6" class="tw-text-{{iconColor}}"></i-icon>
    <span [id]="idPrefix+'-'+index"> {{label}} </span>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ToggleTagComponent {
  @Input() idPrefix='toggle-tag';
  @Input() index=0;
  @Input() id!: string | number;
  @Input() label!: string;
  @Input() set selectable(value: boolean) {
    this._selectable = value;
    this.twClasses = buildTwClasses(
      this._selectable, 
      this._selectable ? this._selected : false,
      this.icon,
      this.iconPosition
    );
  };
  @Input() set selected(value: boolean) {
    this._selected = value;
    this.twClasses = buildTwClasses(
      this._selectable,
      this._selectable ? this._selected : false,
      this.icon,
      this.iconPosition
    );
  };
  @Input() icon = '';
  @Input() iconColor = 'primary-900';
  @Input() iconPosition: Position = 'start';

  @Output() tagClicked = new EventEmitter<TagClickEvent>();

  @HostBinding('class') private twClasses = buildTwClasses(false, false, '', 'start');

  private _selectable = false;
  private _selected = false;

  @HostListener('click')
  onClick(): void {
    if (this._selectable) {
      this._selected = !this._selected;
      this.tagClicked.emit({
        id: this.id,
        label: this.label,
        isSelected: this._selected
      });
    }
  }
}
