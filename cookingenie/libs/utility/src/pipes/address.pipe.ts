import { PipeTransform, Pipe } from '@angular/core';
import { EMPTY_GUID } from '../config/constants';

@Pipe({
  name: "address"
})
export class AddressPipe implements PipeTransform {
  transform(value: any) {
    let completeAddress = "";
    if (value != null && value.addressId != EMPTY_GUID) {
      if (value.addressLine1 != null && value.addressLine1 != "") {
        completeAddress = value.addressLine1;
      }
      if (value.addressLine2 != null && value.addressLine2 != "") {
        completeAddress = completeAddress + ", " + value.addressLine2;
      }
      if (value.city != null) {
        completeAddress = completeAddress + ", " + value.city;
      }
      if (value.stateCode != null) {
        completeAddress = completeAddress + ", " + value.stateCode;
      }
      if (value.zipCode != null) {
        completeAddress = completeAddress + " - " + value.zipCode;
      }
    }
    return completeAddress;
  }
}

@Pipe({
  name: "addressSepratePipe"
})
export class AddressSepratePipe implements PipeTransform {
  transform(value: any) {
    let completeAddress = "";
    const address = value.split(",");
    for (let i = 0; i < address.length; i++) {
      if (address[i] != "") {
        completeAddress = completeAddress + ", " + address[i];
      }
    }
    return completeAddress.substr(1);
  }
}
