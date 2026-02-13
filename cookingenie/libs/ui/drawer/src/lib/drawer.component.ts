import { Component, HostBinding, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DrawerSize } from '../drawer.type';

const buildTwClasses = 'tw-block tw-fixed tw-top-0 tw-left-0 tw-w-full tw-h-full tw-z-[200] tw-bg-black tw-bg-opacity-30';

@Component({
  selector: 'cg-drawer',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './drawer.component.html',
  styleUrls: ['./drawer.component.scss'],
})
export class DrawerComponent {

  @HostBinding('class') twClasses = buildTwClasses;
  @Input() size: DrawerSize | '' = 'lg';

}
