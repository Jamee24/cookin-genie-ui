import { Directive } from '@angular/core';
import { AbstractControl, NG_VALIDATORS, ValidationErrors, Validator } from '@angular/forms';

@Directive({
  selector: '[cgNoWhitespaceOnly]',
  standalone: true,
  providers: [
    { provide: NG_VALIDATORS, useExisting: NoWhitespaceOnlyDirective, multi: true },
  ]
})
export class NoWhitespaceOnlyDirective implements Validator {

  validate(control: AbstractControl): ValidationErrors | null {
    if (!control.value || control.value.trim() === '') {
      return { required: true };
    }
    return null;
  }
}
