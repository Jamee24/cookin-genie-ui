import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import {ContactFormData} from './contact-us/contact-us.component';
import { Observable } from 'rxjs';
import { environment } from '@env/environment';
@Injectable({
  providedIn: 'root'
})
export class ContactUsService {

  private contactUsURL = 'up/User/UserEnquiry';

  constructor(private Http:HttpClient) { }

  postContactUsData(payLoad:ContactFormData): Observable<any>{
    const url = `${environment.apiGateWayUrl}${this.contactUsURL}`;
    return this.Http.post(url, payLoad);
  }
}
