import { BehaviorSubject } from 'rxjs';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class PrintGiftCertificateBarService {
  printGiftCertificateData = {
    amount: '',
    name: '',
    validTill: '',
    giftCode: '',
    flag: false,
    giftId: 0,
    giftDetailId: 0,
    status: null,
  };
  private printGiftCertificate = new BehaviorSubject(
    this.printGiftCertificateData
  );
  printGiftCertificateObs = this.printGiftCertificate.asObservable();
  toggleEditBar(obj): void {
    this.printGiftCertificate.next(obj);
  }
  constructor() {}
}
