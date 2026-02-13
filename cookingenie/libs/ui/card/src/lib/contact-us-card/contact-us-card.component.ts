import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface ContactDetails{
  title: string ,
  description: string,
  contact_via:string,
}
@Component({
  selector: 'cg-contact-us-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './contact-us-card.component.html',
})
export class ContactUsCardComponent {

  @Input() image!: string;
  @Input() title!:string;
  @Input() description!:string;
  @Input() value!:string;
}
