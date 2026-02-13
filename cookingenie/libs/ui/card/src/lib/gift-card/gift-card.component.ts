import { ChangeDetectionStrategy, Component, EventEmitter, HostBinding, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonModule } from '@cookingenie/button';

const base = 'tw-inline-flex tw-flex-col tw-border tw-border-stone-100 tw-rounded-2xl tw-w-full';

@Component({
  selector: 'cg-gift-card',
  standalone: true,
  imports: [
    CommonModule,
    ButtonModule
  ],
  templateUrl: './gift-card.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GiftCardComponent {
  @Input() title!: string;
  @Input() imagePath!: string;

  @Output() cardAction = new EventEmitter<void>();

  @HostBinding('class') private twClasses = `${base}`;

  giftNowClicked(): void {
    this.cardAction.emit();
  }

  joinTitle(title: string) {
    return title.trim().split(' ').join('-').toLowerCase();
  }
}
