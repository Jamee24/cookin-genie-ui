import { ChangeDetectionStrategy, Component, EventEmitter, HostBinding, HostListener, Input, OnChanges, OnInit, Output, SimpleChanges, } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { IconsComponent } from '@cookingenie/icons';
import { ClickOutsideDirective, PricePersonInfo } from '@cookingenie/utility';
type ChangeFn = (option: PricePersonInfo) => void;
type VoidFn = () => void;
const base = 'tw-inline-flex tw-flex-col tw-relative tw-cursor-pointer';
export const sizes = ['sm', 'lg'];
export type Size = (typeof sizes)[number];
const sizeClasses: Record<Size, string> = {
  sm: 'tw-text-[12px] tw-leading-[18px]',
  lg: 'tw-text-base',
};
const buildTwClasses = (size: Size) => {
  return `${base} ${sizeClasses[size]}`;
};

@Component({
  selector: 'cg-ppdropdown',
  standalone: true,
  imports: [CommonModule, IconsComponent, ClickOutsideDirective],
  templateUrl: './price-person-dropdown.component.html',
  styleUrls: ['./price-person-dropdown.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      multi: true,
      useExisting: PricePersonDropdownComponent,
    },
  ],
})
export class PricePersonDropdownComponent implements ControlValueAccessor, OnInit, OnChanges {
  @Input() options: PricePersonInfo[] = [];
  @Input() defaultOption!: PricePersonInfo;
  @Input() dishAddedToCart!: boolean;
  @Input() position: 'up' | 'down' = 'down';
  @Input() isGiftCard = false;
  @Input() ppType = '';
  @Input() id = '';
  @Input() hasCloseMouseLeave = false;
  @Input() set size(value: Size) {
    this._size = value;
    this.twClasses = buildTwClasses(value);
  }
  get size(): Size {
    return this._size;
  }
  @Input() isDisabled = false;
  @Input() isViewOnlyMode = false;
  @Output() selectionChange = new EventEmitter<PricePersonInfo>();
  @HostBinding('class') private twClasses = buildTwClasses('lg');

  private _size: Size = 'lg';
  isOpen = false;
  selectedOption!: PricePersonInfo;
  onChange: ChangeFn | undefined;
  onTouched: VoidFn | undefined;
  touched = false;
  disabled = false;

  ngOnInit(): void {
    this.onSelectedOptionChange();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes) {
      this.onSelectedOptionChange();
    }
  }

  checkDishAddedToCart(isCart: boolean): string {
    // const classes = isCart ? `tw-bg-secondary-900 tw-bg-opacity-5 tw-border tw-border-secondary-900` : `hover:tw-bg-stone-100`;
    const classes = isCart ? 'ppSelectedCart' : 'ppNotSelectedCart';
    return classes;
  }

  onSelectedOptionChange(): void {
    this.selectedOption = this.defaultOption || this.options[0] || { price: 0, portion: 0 };
  }

  toggleDropdown(e: Event): void {
    if (this.hasCloseMouseLeave) {
      e.stopPropagation();
    }
    if (this.disabled) {
      return;
    }
    this.isOpen = !this.isOpen;
  }

  actionDropdownClose(): void {
    this.isOpen = false;
  }

  selectOption(option: PricePersonInfo): void {
    this.markAsTouched();
    this.selectedOption = option;
    if (this.onChange) {
      this.onChange(option);
    }
    this.selectionChange.emit(option);
    this.isOpen = false;
  }

  writeValue(option: PricePersonInfo): void {
    this.selectedOption = option;
  }

  registerOnChange(onChange: ChangeFn): void {
    this.onChange = onChange;
  }

  registerOnTouched(onTouched: VoidFn): void {
    this.onTouched = onTouched;
  }

  markAsTouched(): void {
    if (this.onTouched && !this.touched) {
      this.onTouched();
      this.touched = true;
    }
  }

  setDisabledState(isDisabled: boolean): void {
    this.disabled = isDisabled;
  }

  @HostListener('mouseleave')
  onMouseLeave() {
    if (this.hasCloseMouseLeave) {
      this.actionDropdownClose();
    }
  }
}
