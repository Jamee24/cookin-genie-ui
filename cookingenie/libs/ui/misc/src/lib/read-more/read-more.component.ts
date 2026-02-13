import { ChangeDetectionStrategy, Component, HostBinding, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonModule } from '@cookingenie/button';

@Component({
  selector: 'cg-read-more',
  standalone: true,
  imports: [
    CommonModule,
    ButtonModule
  ],
  templateUrl: './read-more.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ReadMoreComponent {
  @Input() text = '';
  @Input() clipLength = 0
  @Input() clipMaxLimit = 0;

  @HostBinding('class') twClass = 'tw-block tw-text-[14px] tw-leading-[22px] tw-break-words';

  showFullText = false;
}
