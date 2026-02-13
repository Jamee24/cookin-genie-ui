import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { IconsComponent } from '@cookingenie/icons';

@Component({
  selector: 'cg-icon-card',
  standalone: true,
  imports: [CommonModule, IconsComponent],
  templateUrl: './icon-card.component.html',
  styleUrls: ['./icon-card.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class IconCardComponent {
  @Input() IconName = '';
  @Input() Title = '';
  @Input() Content = '';
  @Input() Index = 0;
}
