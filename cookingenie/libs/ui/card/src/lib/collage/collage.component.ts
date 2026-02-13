import { ChangeDetectionStrategy, Component, HostBinding, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'cg-collage',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './collage.component.html',
  styleUrls: ['./collage.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CollageComponent {
  @Input() set imageList(list: string[]) {
    this.collageList = this.generateCollageList(list);
  };

  @HostBinding('class') twClasses = 'tw-flex tw-gap-2 tw-w-full tw-overflow-hidden';

  collageList: string[][] = [];

  generateCollageList(images: string[]): string[][] {
    const collage = [];
    if (images.length > 0) {
      collage.push(images.slice(0,1));
    }

    if (images.length > 1) {
      collage.push(images.slice(1,3));
    }

    if (images.length > 3) {
      collage.push(images.slice(3,5));
    }
    return collage;
  }
}
