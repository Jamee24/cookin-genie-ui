import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, EventEmitter, HostBinding, Input, OnInit, Output, ViewEncapsulation } from '@angular/core';
import { AvatarComponent } from '@cookingenie/avatar';
import { ButtonModule } from '@cookingenie/button';
import { IconsComponent } from '@cookingenie/icons';
import { TagComponent } from '@cookingenie/tag';
import { StarRatingComponent } from '@cookingenie/ui/star-rating';
import { deepClone } from '@cookingenie/utility';
import { timer } from 'rxjs';

const baseOld = 'tw-w-[354px] tw-inline-block tw-bg-white tw-rounded-2xl tw-border tw-border-grey-100';
const hoverOld = 'tw-transition-all tw-duration-300 hover:tw-shadow hover:tw-scale-105 hover:tw-z-50';
const base = 'chefCard';
const hover = 'tw-transition-all tw-duration-300 hover:tw-shadow';

@Component({
  selector: 'cg-chef-card',
  standalone: true,
  imports: [
    CommonModule,
    TagComponent,
    IconsComponent,
    AvatarComponent,
    StarRatingComponent,
    ButtonModule,
  ],
  templateUrl: './chef-card.component.html',
  styleUrls: ['./chef-card.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
})
export class ChefCardComponent implements OnInit {
  @Input() name!: string;
  @Input() aliasName!: string;
  @Input() rating!: number;
  @Input() reviewCount!: number;
  @Input() chefTag!: string;
  @Input() cuisine!: string[];
  @Input() nextAvailability!: string;
  @Input() minimumOrderValue!: number;
  @Input() imagePath?: string;
  @Input() chefLocation = '';
  @Input() coverImage = '';
  @Input() newExplorChefUI = false;
  @Input() isChefFav = false;
  @Input() showFavourite = false;
  @Input() index = 0;
  @Output() emitViewMenu = new EventEmitter<boolean>(false);
  @Output() emitHandleFavourite = new EventEmitter<any>();

  // @HostBinding('class') private twClasses = `${base} ${hover}`;
  // @HostBinding('class') private twClasses = `${this.newExplorChefUI ? base : baseOld} ${this.newExplorChefUI ? hover : hoverOld}`;

  @HostBinding('class') public get twClasses() {
    return this.newExplorChefUI ? `${base} ${hover}` : `${baseOld} ${hoverOld}`;
  }

  defaultChefImage = './assets/images/default/placeholder.jpg';
  isImageError = false;
  visibleCuisines: string[] = [];
  hoverCuisines: string[] = [];
  showHoverCuisines = false;
  currentRating = 2.75;
  isFavDisabled = false;

  constructor() {
    this.rating = 0;
    this.reviewCount = 0;
    this.minimumOrderValue = 0;
  }

  ngOnInit(): void {
    if (this.cuisine && this.cuisine?.length) {
      // Sorting cuisines based on length in desc order
      const cuisines = deepClone(this.cuisine);
      cuisines.sort();
      this.visibleCuisines = cuisines.slice(0, 4);
      this.hoverCuisines = cuisines.slice(4);
    }
  }

  onImageLoadFailure(): void {
    this.isImageError = true;
  }

  handleViewMenu(): void {
    this.emitViewMenu.emit(true);
  }

  joinName(name: string) {
    return name.trim().split(' ').join('-').toLowerCase();
  }

  handleChefFav(event: Event): void {
    event.stopPropagation();
    this.isFavDisabled = true;
    this.emitHandleFavourite.emit();
    timer(1500).subscribe(() => !this.isFavDisabled)
  }
}
