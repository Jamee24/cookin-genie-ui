/* eslint-disable @typescript-eslint/no-explicit-any */
import { Component, DestroyRef, EventEmitter, Input, OnInit, Output, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ControlValueAccessor, FormControl, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { noop, debounceTime, tap } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { RadioGroupDirection, RadioGroupOption } from './radio-group.type';

@Component({
  selector: 'cg-radio-group',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormsModule],
  templateUrl: './radio-group.component.html',
  styleUrls: ['./radio-group.component.scss'],
})
export class RadioGroupComponent implements ControlValueAccessor, OnInit {

  @Input({ required: true }) options: RadioGroupOption[] = [];
  @Input() direction: RadioGroupDirection | '' = 'vertical';
  @Input() labelClasses = '';
  @Input() labelIdPrefix = '';
  @Output() emitRadioChangeValue = new EventEmitter<any>();

  readonly radioGroupFrom: FormGroup = new FormGroup<{ value: FormControl<string | null> }>({
    value: new FormControl<any>(''),
  });

  private readonly destroyRef: DestroyRef = inject(DestroyRef);

  onChange: (value: unknown) => void = noop;
  onTouch: () => void = noop;

  ngOnInit(): void {
    this.radioGroupFrom.valueChanges
      .pipe(
        debounceTime(200),
        tap(({ value }) => { this.onChange(value) }),
        takeUntilDestroyed(this.destroyRef)
      )
      .subscribe(res => {
        this.emitRadioChangeValue.emit(res);
      });

    if (this.options) {
      const find = this.options.find(x => x.checked)?.value;
      if (find) {
        this.writeValue(find)
      }
    }
  }

  registerOnChange(fn: (value: unknown) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouch = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    isDisabled ? this.radioGroupFrom.disable() : this.radioGroupFrom.enable();
  }

  writeValue(value: any): void {
    this.radioGroupFrom.patchValue({ value }, { emitEvent: false });
  }
}
