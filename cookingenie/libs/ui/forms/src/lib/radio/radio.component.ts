import { NG_VALUE_ACCESSOR, ControlValueAccessor } from '@angular/forms';
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Input, Output, EventEmitter, forwardRef } from '@angular/core';
@Component({
  selector: 'cg-radio',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './radio.component.html',
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => RadioComponent),
      multi: true,
    },
  ],
})

export class RadioComponent implements ControlValueAccessor {
  @Input() size: 'large' | 'medium' | 'small' = 'medium';
  @Input() label!: string;
  @Input() value!: string;
  @Input() checked!: boolean;
  @Input() disable!: boolean;
  @Output() radio = new EventEmitter<string>();
  disabled!: boolean;

  onChange = (value: any): void => {};
  onTouched = (): void => {};

  changeRadio(event: Event) {
    const radio = event.target as HTMLInputElement;
    this.value = radio.value;
    this.onChange(this.value);
    this.radio.emit(this.value);
  }

  registerOnChange(fn: any): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.disabled = isDisabled;
  }

  writeValue(value: string): void {
    this.value = value;
  }

  markAsTouched(): void {
    this.onTouched();
  }
}
