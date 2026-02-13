import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ContactUsCardComponent } from '@cookingenie/card';
import { AccordionComponent } from '@cookingenie/accordion';
import { ToastrService } from '@cookingenie/toastr';
import { Store } from '@ngrx/store';
import { UserEntity, selectUserData } from '@cookingenie/data-store'

import {
  FormControl,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { ContactUsService } from '../contact-us.service';
import { IconsComponent } from '@cookingenie/icons';
import { CG_REGEX, MetaService } from '@cookingenie/utility';
import { Meta, Title } from '@angular/platform-browser';
import { NgxMaskDirective, NgxMaskPipe, provideNgxMask } from 'ngx-mask';
import { ButtonModule } from '../../../../ui/button/src';


export interface ContactFormData {
  name: string;
  email: string;
  phone: number;
  zipcode: number;
  subject: string;
}
@Component({
  selector: 'cg-contact-us',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    ContactUsCardComponent,
    AccordionComponent,
    IconsComponent,
    NgxMaskDirective,
    NgxMaskPipe,
    ButtonModule
  ],
  providers: [
    provideNgxMask()
  ],
  templateUrl: './contact-us.component.html',
  styleUrls: ['./contact-us.component.scss'],
})
export class ContactUsComponent implements OnInit {

  public contactUsform!: FormGroup;
  public userDetail!: UserEntity;
  itemList = [
    {
      title: 'How can I book a private chef through Cookingenie?',
      content:
        'Lorem ipsum dolor sit amet consectetur adipisicing elit. Rem voluptates cumque nihil n.',
    },
    {
      title: 'What types of cuisine and dining experiences can I choose from?',
      content:
        'Lorem ipsum dolor sit , excepturi commodi nobis ad, a eveniet libero  Voluptatem totam dolorem ipsam maiores corporis labore ratione! Tempor ',
    },
    {
      title: 'Are the private chefs on Cookingenie certified and experienced?',
      content:
        'Lorem ipsum dolor sit , excepturi commodi nobis ad, a eveniet libero  Voluptatem totam dolorem ipsam maiores corporis labore ratione! Tempor ',
    },
    {
      title: 'Can I request special dietary accommodations for my event?',
      content:
        'Lorem ipsum dolor sit , excepturi commodi nobis ad, a eveniet libero  Voluptatem totam dolorem ipsam maiores corporis labore ratione! Tempor ',
    },
    {
      title: 'How far in advance should I book a private chef for my event?',
      content:
        'Lorem ipsum dolor sit , excepturi commodi nobis ad, a eveniet libero  Voluptatem totam dolorem ipsam maiores corporis labore ratione! Tempor ',
    },
    {
      title:
        'Are there any additional services or add-ons available for private chef experiences?',
      content:
        'Lorem ipsum dolor sit , excepturi commodi nobis ad, a eveniet libero  Voluptatem totam dolorem ipsam maiores corporis labore ratione! Tempor voluptate facilis ei',
    },
  ];
  public blockTextOne = 'Were here to listen. <br/> Drop us a line and lets connect.'

  constructor(
    private _contactService: ContactUsService,
    private title: Title,
    private meta: Meta,
    private metaService: MetaService,
    private alertService: ToastrService,
    private store$: Store,
    ) {}

  ngOnInit() {
    this.contactUsform = new FormGroup({
      name: new FormControl('', Validators.required),
      email: new FormControl('', [Validators.required, Validators.pattern(CG_REGEX.email)]),
      phone: new FormControl('', [
        Validators.required,
        Validators.pattern(/^\d{10}$/)
      ]),
      zipcode: new FormControl('', [
        Validators.required,

      ]),
      description: new FormControl(''),
      enquiryType: new FormControl(11),
    });

    this.store$.select(selectUserData).subscribe({
      next: user => {
        if (user) {
          this.userDetail = user;
          this.contactUsform.patchValue({
            email: this.userDetail.email,
            name: this.userDetail.lastName ? this.userDetail.firstName + " " + this.userDetail.lastName : this.userDetail.firstName,
            phone: this.userDetail.phone,
          });
        }
      }
    });

    this.setTitleAndMeta();
  }
  setTitleAndMeta(): void {
    this.title.setTitle("Contact Us | CookinGenie");
    const description: HTMLMetaElement | null = this.meta.getTag('name="description"');
    if (description) { this.meta.removeTagElement(description) };
    this.meta.addTag({
      name: 'description',
      content: "Have questions? Get in touch with the CookinGenie support team to get answers to all your concerns and queries."
    });
    this.metaService.createCanonicalURL();
    this.metaService.createAlternativeCanonicalURL();
  }
  get control() {
    return this.contactUsform.controls;
  }
  submitContactForm() {
    if (this.contactUsform.valid) {
      this._contactService
        .postContactUsData(this.contactUsform.value)
        .subscribe((res: any) => {
          if (res && res?.data) {
            this.alertService.success("Thanks for contacting us.");
            this.contactUsform.reset();
            this.contactUsform.get('enquiryType')?.patchValue(11);
          }
        })

    } else {
      this.contactUsform.markAllAsTouched();
    }

  }
}
