/* eslint-disable @typescript-eslint/no-explicit-any */
import { PipeTransform, Pipe } from '@angular/core';
import { Guid } from 'guid-typescript';

@Pipe({
  name: 'address',
  standalone: true,
})
export class AddressPipe implements PipeTransform {
  transform(value: any) {
    let completeAddress = '';
    if (value != null && (value.id > 0 || value.addressId != Guid.EMPTY)) {
      if (value.addressLine1 != null && value.addressLine1 != '') {
        completeAddress = value.addressLine1;
      }
      if (value.addressLine2 != null && value.addressLine2 != '') {
        completeAddress = completeAddress + ', ' + value.addressLine2;
      }
      if (value.city != null) {
        completeAddress = completeAddress + ', ' + value.city;
      }
      if (value.stateCode != null) {
        completeAddress = completeAddress + ', ' + value.stateCode;
      }
      if (value.zipcode != null) {
        completeAddress = completeAddress + ' - ' + value.zipcode;
      } else if (value.zipCode != null) {
        completeAddress = completeAddress + ' - ' + value.zipCode;
      }
      if (value.addressType != null) {
        completeAddress = completeAddress + ' - ' + value.addressType;
      }
    }

    return completeAddress;
  }
}


