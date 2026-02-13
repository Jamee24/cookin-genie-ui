/* eslint-disable @typescript-eslint/no-explicit-any */
import { Component, ElementRef, EventEmitter, Input, Output, Renderer2, ViewChild, forwardRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IconsComponent } from '@cookingenie/icons';
import { ButtonModule } from '@cookingenie/button';
import { ControlValueAccessor, FormControl, NG_VALUE_ACCESSOR, ReactiveFormsModule } from '@angular/forms';
import { BillingCard } from '@cookingenie/utility';

@Component({
  selector: 'cg-billing-card',
  standalone: true,
  imports: [CommonModule, IconsComponent, ButtonModule, ReactiveFormsModule],
  templateUrl: './billing-card.component.html',
  styleUrls: ['./billing-card.component.scss'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => BillingCardComponent),
      multi: true,
    },
  ],
})
export class BillingCardComponent implements ControlValueAccessor {

  @ViewChild('inputElement', {static: false}) inputElement!: ElementRef;
  @Input() controlValue = {} as BillingCard;
  @Input() name = '';
  @Input() index=0;
  @Input() isDisabled: any = null;
  @Input() isEditable = false;
  @Output() changeCard$ = new EventEmitter<object>();
  public formControl: FormControl = new FormControl();

  constructor(
    private _renderer: Renderer2
  ){}

  writeValue(value: any): void {
    this.formControl.patchValue(value);
  }

  registerOnChange(fn: any): void {
    this.formControl.valueChanges.subscribe((val) => fn(val));
  }

  registerOnTouched(fn: any): void {
    this.formControl.valueChanges.subscribe(val => fn(val));
  }

  onCardChange(value: BillingCard, type: string): void {
    const obj = {
      value: value,
      type: type
    }
    this.changeCard$.emit(obj);
  }
}
