import { ChangeDetectionStrategy, Component, HostBinding, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

const base = 'tw-inline-flex tw-items-center tw-justify-center tw-rounded-full tw-text-[12px] tw-leading-[18px] tw-h-5 tw-w-5';

export const themes = ['primary', 'secondary'] as const;
export type Theme = typeof themes[number];
const themeClasses: Record<Theme, string> = {
  primary: 'tw-bg-primary-900 tw-text-white',
  secondary: 'tw-bg-secondary-900 tw-text-white'
}

const buildTwClasses = (theme: Theme) => {
  return `${base} ${themeClasses[theme]}`;
}

@Component({
  selector: 'cg-badge',
  standalone: true,
  imports: [CommonModule],
  template: `{{value}}`,
  styles: [],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BadgeComponent {
  @Input() value!: number
  @Input() set theme(value: Theme) {
    this._theme = value;
    this.twClasses = buildTwClasses(value);
  }
  @HostBinding('class') private twClasses = buildTwClasses('primary');

  private _theme: Theme = 'primary';
}
