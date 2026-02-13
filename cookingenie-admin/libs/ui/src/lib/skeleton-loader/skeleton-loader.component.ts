import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-skeleton-loader',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './skeleton-loader.component.html',
  styleUrls: ['./skeleton-loader.component.scss'],
})
export class SkeletonLoaderComponent {
  @Input() height: any = '25px';
  @Input() minHeight: any = '';
  @Input() maxHeight: any = '';
  @Input() width: any = '';
  @Input() minWidth: any = '';
  @Input() maxWidth: any = '';
  @Input() radius: any = '4px';
  @Input() count = 1;
  @Input() class = '';
}
