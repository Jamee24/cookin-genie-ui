import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export function expiryDatePatternValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    if (!control.value) {
      return null;
    }

    const pattern = /^(0[1-9]|1[0-2])\d{2}$/;

    if (!pattern.test(control.value)) {
      return { invalidExpiryDatePattern: true };
    }

    // const [month, year] = control.value.split('/');
    const [monthVal1, monthVal2, yearVal1, yearVal2] = control.value.split('');
    const currentDate = new Date();
    const currentYear = currentDate.getFullYear();
    const currentMonth = currentDate.getMonth() + 1; // Month is zero-based

    if (currentYear > parseInt('20' + (yearVal1 + '' + yearVal2), 10) || (currentYear === parseInt('20' + (yearVal1 + '' + yearVal2), 10) && currentMonth > parseInt((monthVal1 + '' + monthVal2), 10))) {
      return { invalidExpiryDate: true };
    }

    return null;
  };
}
