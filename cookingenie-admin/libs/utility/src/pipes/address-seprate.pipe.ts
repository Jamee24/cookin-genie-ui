/* eslint-disable @typescript-eslint/no-explicit-any */
import { PipeTransform, Pipe } from '@angular/core';

@Pipe({
  name: 'addressSepratePipe',
  standalone: true,
})
export class AddressSepratePipe implements PipeTransform {
  transform(value: any) {
    let completeAddress = '';
    const address = value.split(',');
    for (let i = 0; i < address.length; i++) {
      if (address[i] != '') {
        completeAddress = completeAddress + ', ' + address[i];
      }
    }

    return completeAddress.substr(1);
  }
}
