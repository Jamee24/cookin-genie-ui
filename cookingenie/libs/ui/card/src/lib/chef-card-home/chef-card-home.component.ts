import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IconsComponent } from '@cookingenie/icons';

@Component({
  selector: 'cg-chef-card-home',
  standalone: true,
  imports: [CommonModule, IconsComponent],
  templateUrl: './chef-card-home.component.html',
  styleUrls: ['./chef-card-home.component.scss'],
})
export class ChefCardHomeComponent {
  @Input() IconName = '';
  @Input() ChefImage = '';
  @Input() ChefName = '';
  @Input() ChefRating = 0;
  @Input() ChefJobsDone = 0;
  @Input() Index = 0;
}
