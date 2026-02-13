export interface GenieEditModel {
  fileId: any;
  fileModel: any;
  genieId: any;
  leadTime: any;
  coverageArea: any;
  partiallySaved: any;
  sequenceNo: any;
  story: any;
  firstName: any;
  lastName: any;
  email: any;
  phoneNumber: any;
  password: any;
  roleId: any;
  addressModel: IAddress;
  serviceArea: any;
}

export interface IAddress {
  addressId: any;
  addressLine1: any;
  addressLine2: any;
  addressType: any;
  cityId: any;
  zipCode: any;
  zipId: any;
  stateId: any;
  countryId: any;
  latitude: any;
  longitude: any;
}
