import { ChangeDetectionStrategy, Component, EventEmitter, HostBinding, Input, OnInit, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { ButtonModule } from '@cookingenie/button';
import { IconsComponent } from '@cookingenie/icons';
import { AvatarComponent } from '@cookingenie/avatar';
import { PricePersonDropdownComponent } from '@cookingenie/dropdown';
import { DISH_COUNT_THRESHOLD, NoWhitespaceOnlyDirective, PricePersonInfo } from '@cookingenie/utility';
import { ReadMoreComponent } from '@cookingenie/ui/misc';
import { timer } from 'rxjs';

export type DishAction = 'add' | 'update' | 'update_portion' | 'update_instruction' | 'remove_instruction' | 'delete';
export interface AddDishEvent {
  type: DishAction;
  cartItemId?: string;
  itemId?: string;
  selectedPrice?: PricePersonInfo;
  instruction?: string;
}

const base = 'tw-inline-flex tw-flex-col tw-gap-3 tw-w-full';
const boxClasses = 'tw-py-4 tw-border-b-2 tw-border-stone-100 last:tw-border-b-0';

@Component({
  selector: 'cg-dish-card',
  standalone: true,
  imports: [
    CommonModule,
    AvatarComponent,
    ButtonModule,
    IconsComponent,
    PricePersonDropdownComponent,
    FormsModule,
    ReadMoreComponent,
    NoWhitespaceOnlyDirective
  ],
  templateUrl: './dish-card.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DishCardComponent implements OnInit {
  @Input() title!: string;
  @Input() description!: string;
  @Input() subDescription!: string;
  @Input() priceOptions: PricePersonInfo[] = [];
  @Input() isAddedToCart!: boolean;
  @Input() dishCount = 0;
  @Input() showChefInfo!: boolean;
  @Input() chefId!: string;
  @Input() chef!: string;
  @Input() chefRating!: number;
  @Input() chefImagePath!: string;
  @Input() chefNextAvailability!: string;
  @Input() ingredientsCollection: string[] = [];
  @Input() id!:string;
  @Input() idPrefix!:string;
  @Input() index = 0;
  @Input() set instructionNote(val: string) {
    this.instructions = val;
    this.existingInstruction = val;
    this.addedInstructions = !!val;
    this.showEditInstrutions = false;
  };
  @Input() isDisabled = false;

  @Output() addToCart = new EventEmitter<AddDishEvent>();
  @Output() avatarClicked = new EventEmitter<void>();

  @HostBinding('class') private twClasses = `${base} ${boxClasses}`;

  showEditInstrutions = false;
  addedInstructions = false;
  instructions = '';
  existingInstruction = '';
  isIngredientsReadMore = false;
  dishCountThreshold = DISH_COUNT_THRESHOLD;
  private selectedPrice: PricePersonInfo = { price: 0, portion: 0 };

  ngOnInit(): void {
    if (this.priceOptions) {
      this.selectedPrice = this.priceOptions[0];
    }
  }

  onPriceSelectionChange(priceInfo: PricePersonInfo): void {
    this.selectedPrice = priceInfo;

    if (this.isAddedToCart) {
      this.addToCart.emit({
        type: 'update_portion',
        selectedPrice: this.selectedPrice
      });
    }
  }

  onAddClicked(): void {
    this.isDisabled = true;
    this.addToCart.emit({
      type: 'add',
      selectedPrice: this.selectedPrice,
    });
    timer(5000).subscribe(() => this.isDisabled = false);
  }

  showInstructions(val: boolean, isCancel: boolean): void {
    this.showEditInstrutions = val;
    if (isCancel) {
      this.instructions = this.existingInstruction;
    }
  }

  addInstructions(): void {
    this.showInstructions(false, false);
    this.instructions = this.instructions.trim();
    this.addedInstructions = true;
    this.existingInstruction = this.instructions;
    this.addToCart.emit({
      type: 'update_instruction',
      instruction: this.instructions
    });
  }

  removeInstructions(): void {
    this.showInstructions(false, false);
    this.addedInstructions = false;
    this.existingInstruction = '';
    this.instructions = '';
    this.addToCart.emit({
      type: 'remove_instruction'
    });
  }

  getDefaultOption(): PricePersonInfo {
    if (this.isAddedToCart) {
      return this.priceOptions.find(op => op.isCartPortion) || this.priceOptions.find(op => op.isOrderPortion) || this.priceOptions[0];
    }
    return this.priceOptions[0];
  }

  onAvatarClick(): void {
    this.avatarClicked.emit();
  }
}
