import {
  ControlValueAccessor,
  NG_VALUE_ACCESSOR,
  FormsModule,
} from '@angular/forms';
import { CommonModule } from '@angular/common';
import {
  Component,
  Input,
  Output,
  forwardRef,
  EventEmitter,
} from '@angular/core';

@Component({
  selector: 'cg-toggle',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './toggle.component.html',
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => ToggleComponent),
      multi: true,
    },
  ],
})

export class ToggleComponent implements ControlValueAccessor {
  @Input() size: 'large' | 'medium' | 'small' | 'xsmall'  = 'medium';
  @Input() label!: string;
  @Input() value!:boolean;
  @Output() toggleChange = new EventEmitter();
  disabled = false;
  // eslint-disable-next-line @typescript-eslint/no-empty-function
  onChange = (value: boolean): void => {};
  // eslint-disable-next-line @typescript-eslint/no-empty-function
  onTouched = (): void => {};
  tgChange(event: Event) {
    const checkbox = event.target as HTMLInputElement;
    if (checkbox) {
      this.onChange(checkbox.checked);
      this.toggleChange.emit(checkbox.checked);
    }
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

  writeValue(value: boolean): void {
    this.value = value;
  }

  markAsTouched(): void {
    this.onTouched();
  }
}
