import { Directive, ElementRef, HostListener, Input } from '@angular/core';
import {
  NG_VALIDATORS,
  Validator,
  FormControl,
  ValidatorFn,
  Validators,
  AbstractControl,
} from '@angular/forms';

@Directive({
  selector: '[appInputNumber]',
  standalone: true
})
export class InputNumberDirective {
  constructor(private _el: ElementRef) {}
  @HostListener('input', ['$event']) onInputChange(event) {
    const initalValue = this._el.nativeElement.value;
    // this._el.nativeElement.value = initalValue.replace(/[^0-9]*/g, '');
    this._el.nativeElement.value = initalValue.replace(/\D+/g, '');
    if (initalValue !== this._el.nativeElement.value) {
      event.stopPropagation();
    }
  }
}

@Directive({
  selector: '[min][formControlName],[min][formControl],[min][ngModel]',
  standalone: true,
  providers: [
    { provide: NG_VALIDATORS, useExisting: MinDirective, multi: true },
  ],
})
export class MinDirective implements Validator {
  private _validator: ValidatorFn;
  @Input() public set min(value: string) {
    this._validator = Validators.min(parseInt(value, 10));
  }

  public validate(control: AbstractControl): { [key: string]: any } {
    return this._validator(control);
  }
}

@Directive({
  selector: '[max][formControlName],[max][formControl],[max][ngModel]',
  standalone: true,
  providers: [
    { provide: NG_VALIDATORS, useExisting: MaxDirective, multi: true },
  ],
})
export class MaxDirective implements Validator {
  private _validator: ValidatorFn;
  @Input() public set max(value: string) {
    this._validator = Validators.max(parseInt(value, 10));
  }

  public validate(control: AbstractControl): { [key: string]: any } {
    return this._validator(control);
  }
}
