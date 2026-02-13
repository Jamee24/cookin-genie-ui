import { ChangeDetectionStrategy, Component, EventEmitter, HostBinding, Input, Output, OnInit, OnChanges, SimpleChanges, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AvatarComponent } from '@cookingenie/avatar';
import { ButtonModule } from '@cookingenie/button';
import { PricePersonDropdownComponent } from '@cookingenie/dropdown';
import { IconsComponent } from '@cookingenie/icons';
import { AddDishEvent } from '../dish-card/dish-card.component';
import { ComboCategoryColection, PricePersonInfo, TooltipDirective } from '@cookingenie/utility';
import { ReadMoreComponent } from '@cookingenie/ui/misc';

@Component({
  selector: 'cg-chef-special-card',
  templateUrl: './chef-special-card.component.html',
  standalone: true,
  imports: [
    CommonModule,
    AvatarComponent,
    ButtonModule,
    PricePersonDropdownComponent,
    IconsComponent,
    TooltipDirective,
    ReadMoreComponent,
  ],
  // changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ChefSpecialCardComponent implements OnInit, OnChanges {
  @Input() name!: string;
  @Input() description!: string;
  @Input() rating!: number;
  @Input() dishImagePath!: string;
  @Input() priceOptions: PricePersonInfo[] = [];
  @Input() isAddedToCart!: boolean;

  @Input() showChefInfo!: boolean;
  @Input() chefId!: string;
  @Input() chef!: string;
  @Input() chefRating!: number;
  @Input() chefImagePath!: string;
  @Input() chefNextAvailability!: string;
  @Input() categoryColection: ComboCategoryColection[] = [];
  @Input() set instructionNote(val: string) {
    this.instructions = val;
    if (val) {
      this.isAddedInstruction = true;
    }
  }
  @Input() size: 'sm' | 'lg' | 'full' = 'lg';
  @Input() isDisableButtons = false;
  @Input() index = 0;

  @HostBinding('class.tw-w-[354px]') get small() {
    return this.size === 'sm';
  }
  @HostBinding('class.tw-w-[480px]') get large() {
    return this.size === 'lg';
  }

  @Output() addToCart = new EventEmitter<AddDishEvent>();
  @Output() avatarClicked = new EventEmitter<void>();
  @Output() emitPricePortionValue = new EventEmitter<PricePersonInfo>();

  @HostBinding('class') private twClasses = `tw-flex tw-gap-3 tw-p-3 tw-rounded-xl tw-border tw-border-stone-100 tw-shadow-sm`;

  isDescReadMore = false;
  defaultImage = './assets/images/default/placeholder.jpg';
  isImageError = false;
  isAddedInstruction = false;

  private selectedPrice: PricePersonInfo = { price: 0, portion: 0 };
  private instructions!: string;

  constructor(
    private readonly cdRef: ChangeDetectorRef
  ) { }

  ngOnInit(): void {
    this.selectionPriceOption();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes) {
      this.selectionPriceOption();
    }
  }

  selectionPriceOption(): void {
    if (this.priceOptions) {
      this.selectedPrice = this.priceOptions.find((x) => x.isOrderPortion || x.isCartPortion) || this.priceOptions[0];
    }
  }

  getDefaultOption(): PricePersonInfo {
    if (this.isAddedToCart) {
      return this.priceOptions.find(op => op.isCartPortion) || this.priceOptions.find(op => op.isOrderPortion) || this.priceOptions[0];
    }
    return this.priceOptions[0];
  }

  onPriceSelectionChange(priceInfo: PricePersonInfo): void {
    this.selectedPrice = priceInfo;
    this.emitPricePortionValue.emit(this.selectedPrice);
    if (this.isAddedToCart) {
      this.addToCart.emit({
        type: 'update_portion',
        selectedPrice: priceInfo
      });
    }
  }

  onAddClicked(): void {
    this.isDisableButtons = true;
    this.addToCart.emit({
      type: 'add',
      selectedPrice: this.selectedPrice
    });
    setTimeout(() => {
      this.isDisableButtons = false;
    }, 5000);
  }

  onEditClicked() {
    this.isDisableButtons = true;
    this.addToCart.emit({
      type: 'update',
      selectedPrice: this.selectedPrice
    });
    setTimeout(() => {
      this.isDisableButtons = false;
    }, 5000);
  }

  addIntructions(val: string): void {
    this.instructions = val;
    this.addToCart.emit({
      type: 'update_instruction',
      instruction: val
    });
  }

  onImageLoadFailure(): void {
    this.isImageError = true;
  }

  onAvatarClick(): void {
    this.avatarClicked.emit();
  }
}
