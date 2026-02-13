import { ChangeDetectionStrategy, Component, HostBinding, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

export const USER_PLACEHOLDER_IMAGE = './assets/images/default/placeholder.jpg';
export const USER_LABEL = 'CookinGenie User';

const base = 'tw-inline-flex tw-overflow-hidden';
export const sizes = ['sm', 'md', 'lg', 'xl'] as const;
export type Size = typeof sizes[number];
const sizeClasses: Record<Size, string> = {
  sm: 'tw-h-8 tw-w-8',
  md: 'tw-h-[48px] tw-w-[48px]',
  lg: 'tw-h-[80px] tw-w-[80px]',
  xl: 'tw-h-[276px] tw-w-[276px]'
}

export const roundedSizes = ['none', 'edgemd', 'edgexl', 'full'] as const;
export type RoundedSize = typeof roundedSizes[number];
const roundedClasses: Record<RoundedSize, string> = {
  none: 'tw-rounded-none',
  edgemd: 'tw-rounded-lg',
  edgexl: 'tw-rounded-2xl',
  full: 'tw-rounded-full'
}


const buildTwClasses = (size: Size = 'md', roundedClass:RoundedSize = 'full') => {
  return `${base} ${sizeClasses[size]} ${roundedClasses[roundedClass]}`;
};

@Component({
  selector: 'cg-avatar',
  standalone: true,
  imports: [ CommonModule ],
  template: `
    <img
      class="tw-w-full tw-h-full tw-object-cover"
      [src]="isImageError ? defaultImage : imagePath"
      [alt]="altText"
      (error)="onImageLoadFailure()"
      />`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AvatarComponent {
  @Input() imagePath: string = USER_PLACEHOLDER_IMAGE;
  @Input() altText: string = USER_LABEL;
  @Input() set size(value: Size) {
    this._size = value;
    this.twClasses = buildTwClasses(value, this._roundedClass);
  };
  @Input() set roundedClass(value: RoundedSize) {
    this._roundedClass = value;
    this.twClasses = buildTwClasses(this._size, value);
  }

  private _size: Size = 'md';
  private _roundedClass: RoundedSize = 'full';

  isImageError = false;
  defaultImage = './assets/images/default/placeholder2.jpg';

  @HostBinding('class') twClasses = buildTwClasses();

  onImageLoadFailure(): void {
    this.isImageError = true;
  }
}
