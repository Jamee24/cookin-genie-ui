/* eslint-disable @typescript-eslint/no-explicit-any */
import { CommonModule } from '@angular/common';
import {
  Component,
  Input,
  Output,
  EventEmitter,
  forwardRef,
} from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { IconsComponent } from '@cookingenie/icons';
@Component({
  selector: 'cg-checkbox',
  templateUrl: './checkbox.component.html',
  standalone: true,
  imports: [CommonModule, IconsComponent],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => CheckboxComponent),
      multi: true,
    },
  ],
})
export class CheckboxComponent implements ControlValueAccessor {
  @Input() size: 'large' | 'medium' | 'small' = 'medium';
  @Input() label!: any;
  @Input() value!: any;
  @Input() checked: any;
  @Input() iconSize: 'large' | 'medium' | 'small' = 'medium';
  @Input() id = '';
  @Output() checkboxChange = new EventEmitter<string>();
  @Output() checkboxChangeUnchecked = new EventEmitter<string>();
  @Input() disable!: boolean;
  @Input() labelClass = '';

  onChange = (value: any): void => { };
  onTouched = (): void => { };

  cbChange(event: Event): void {
    const checkbox = event.target as HTMLInputElement;
    if (checkbox.checked === true) {
      this.onChange(checkbox.value);
      this.checkboxChange.emit(checkbox.value);
    } else {
      this.onChange('');
      this.checkboxChangeUnchecked.emit(checkbox.value);
    }
  }

  registerOnChange(fn: any): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void { }

  writeValue(value: string): void { }

  markAsTouched(): void {
    this.onTouched();
  }

  getIconSize(iconSize: string) {
    switch (iconSize) {
      case 'large':
        return '6'
        break;
      case 'small':
        return '4'
        break;
      default:
        return '5'
        break;
    }
  }
}
