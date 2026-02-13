import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, HostBinding, Input } from '@angular/core';
import { IconsComponent } from '@cookingenie/icons';

const base = 'tw-inline-flex tw-justify-center tw-items-center';
const size = 'tw-p-2 tw-leading-none';

export const themes = ['primary', 'inverted', 'success', 'plain'] as const;
export type LabelSize = 'xs' | "sm" | "md";
export type TagFontWeight = 'bold' | 'medium' | 'regular';
export const LobelSizes = ['xs', 'sm', 'md'];
export const TagFontWeights = ['bold', 'medium', 'regular'];
export type Theme = typeof themes[number];
const themeClasses: Record<Theme, string> = {
  primary: 'tw-bg-stone-100 tw-text-stone-900',
  inverted: 'tw-bg-stone-900 tw-bg-opacity-80 tw-text-white',
  success: 'tw-border tw-border-secondary-900 tw-bg-secondary-900 tw-bg-opacity-10',
  plain: 'tw-bg-white tw-text-stone-900',
};

const buildTwClasses = (theme: Theme): string => {
  return `${base} ${size} ${themeClasses[theme]}`;
};

@Component({
  selector: 'cg-tag',
  standalone: true,
  imports: [
    CommonModule,
    IconsComponent
  ],
  template: `<i-icon *ngIf="icon" [width]="'tw-w-4'" [height]="'tw-h-4'" [name]="icon" class="tw-text-{{iconColor}}"></i-icon> {{label}}`,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class TagComponent {
  @Input() label!: string;
  @Input() icon!: string;
  @Input() colorClass!: '';
  @Input() size: LabelSize | "" = "sm";
  @Input() fontWeight: TagFontWeight| '' = 'medium';
  @Input() iconColor = 'white';
  @Input() set theme(value: Theme) {
    this._theme = value;
    this.twClasses = buildTwClasses(this._theme);
  }

  @HostBinding('class') private twClasses = buildTwClasses('primary');
  @HostBinding("class.tw-text-xs")
  @HostBinding("class.tw-rounded-lg")
  @HostBinding("class.tw-gap-1") get extraSmallSize() {
    return this.size === "xs";
  }
  @HostBinding("class.tw-text-sm")
  @HostBinding("class.tw-rounded-[10px]")
  @HostBinding("class.tw-gap-2") get smallSize() {
    return this.size === "sm";
  }
  @HostBinding("class.tw-text-base")
  @HostBinding("class.tw-rounded-xl")
  @HostBinding("class.tw-gap-2") get mediumSize() {
    return this.size === "md";
  }


  @HostBinding("class.tw-font-bold") get weightBold() {
    return this.fontWeight === 'bold'
  }
  @HostBinding("class.tw-font-medium") get weightMedium() {
    return this.fontWeight === 'medium'
  }
  @HostBinding("class.tw-font-normal") get weightRegular() {
    return this.fontWeight === 'regular'
  }

  private _theme: Theme = 'primary';
}
