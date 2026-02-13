import { NameModel } from './name-model';
import { AddressModel } from './address-model';
import { PhoneModel } from './phone-model';

export class PersonModel {
  constructor() {
    this.Name = new NameModel();
    this.Address = new AddressModel();
    this.PhoneNumber = new PhoneModel();
  }
  Id: any;
  Salutation: string;
  email: string;
  Suffix: string;
  Name: NameModel;
  Address: AddressModel;
  PhoneNumber: PhoneModel;
  IsActive: boolean;
  FileId: any;
}
