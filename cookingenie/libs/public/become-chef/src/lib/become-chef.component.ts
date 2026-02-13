import { Component, HostListener, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IconCardComponent } from '@cookingenie/card';
import { AccordionComponent } from '@cookingenie/accordion';
import { Router } from '@angular/router';
import { IconsComponent } from '@cookingenie/icons';

@Component({
  selector: 'cg-become-chef',
  standalone: true,
  imports: [CommonModule, IconCardComponent, AccordionComponent, IconsComponent],
  templateUrl: './become-chef.component.html',
  styleUrls: ['./become-chef.component.scss'],
})
export class BecomeChefComponent implements OnInit{
  public data = [
    {
      iconName: "i-chef-hat",
      title: "Independence",
      content: "<p>Embrace the freedom and flexibility of being an independent private chef while leveraging the power of our platform.</p>"
    },
    {
      iconName: "i-clock",
      title: "Flexibility",
      content: "<p>Enjoy the convenience of setting your own schedule and adapting to meet the unique needs of your clients.</p>"
    },
    {
      iconName: "i-customer-support",
      title: "Support",
      content: "<p>Receive dedicated support and guidance from our team to ensure your success as a private chef</p>"
    },
    {
      iconName: 'i-check-list',
      title: 'Insurance',
      content: "<p>Rest easy knowing that your culinary services are backed by comprehensive insurance coverage for added protection</p>"
    },
    {
      iconName: "i-piggy-bank",
      title: "Payment",
      content: "<p>Experience hassle-free and secure payment processes for seamless transactions and peace of mind.</p>"
    },
    {
      iconName: "i-web-profile",
      title: "Web Profile",
      content: "<p>Showcase your culinary expertise and captivate potential clients with a compelling & professional online profile</p>"
    },
    {
      iconName: "i-calendar",
      title: "Scheduling",
      content: "<p>Effortlessly manage your availability, bookings, and culinary engagements with our intuitive scheduling tools.</p>"
    }
  ]

  itemList = [
    { title: 'How can I book a private chef through Cookingenie?', content: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Rem voluptates cumque nihil nostrum a accusamus assumenda asperiores, aliquid tempore similique optio aspernatur ad ea recusandae expedita  blanditiis? Harum totam adipisci asperiores velit doloremque consequuntur error optio autem quidem laboriosam! Voluptatem totam dolorem ipsam maiores corporis labore ratione! Temporibus, sunt? Nesciunt voluptate facilis eius ducimus fugit neque debitis. Dolorum esse fuga minima quaerat magnam excepturi officia nostrum provident earum qui corporis numquam asperiores temporibus, in et reprehenderit.' },
    { title: 'What types of cuisine and dining experiences can I choose from?', content: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Rem voluptates cumque nihil nostrum a accusamus assumenda asperiores, aliquid tempore similique optio aspernatur ad ea recusandae expedita  blanditiis? Harum totam adipisci asperiores velit doloremque consequuntur error optio autem quidem laboriosam! Voluptatem totam dolorem ipsam maiores corporis labore ratione! Temporibus, sunt? Nesciunt voluptate facilis eius ducimus fugit neque debitis. Dolorum esse fuga minima quaerat magnam excepturi officia nostrum provident earum qui corporis numquam asperiores temporibus, in et reprehenderit.' },
    { title: 'Are the private chefs on Cookingenie certified and experienced?', content: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Rem voluptates cumque nihil nostrum a accusamus assumenda asperiores, aliquid tempore similique optio aspernatur ad ea recusandae expedita  blanditiis? Harum totam adipisci asperiores velit doloremque consequuntur error optio autem quidem laboriosam! Voluptatem totam dolorem ipsam maiores corporis labore ratione! Temporibus, sunt? Nesciunt voluptate facilis eius ducimus fugit neque debitis. Dolorum esse fuga minima quaerat magnam excepturi officia nostrum provident earum qui corporis numquam asperiores temporibus, in et reprehenderit.' },
    { title: 'Can I request special dietary accommodations for my event?', content: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Rem voluptates cumque nihil nostrum a accusamus assumenda asperiores, aliquid tempore similique optio aspernatur ad ea recusandae expedita  blanditiis? Harum totam adipisci asperiores velit doloremque consequuntur error optio autem quidem laboriosam! Voluptatem totam dolorem ipsam maiores corporis labore ratione! Temporibus, sunt? Nesciunt voluptate facilis eius ducimus fugit neque debitis. Dolorum esse fuga minima quaerat magnam excepturi officia nostrum provident earum qui corporis numquam asperiores temporibus, in et reprehenderit.' },
    { title: 'How far in advance should I book a private chef for my event?', content: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Rem voluptates cumque nihil nostrum a accusamus assumenda asperiores, aliquid tempore similique optio aspernatur ad ea recusandae expedita  blanditiis? Harum totam adipisci asperiores velit doloremque consequuntur error optio autem quidem laboriosam! Voluptatem totam dolorem ipsam maiores corporis labore ratione! Temporibus, sunt? Nesciunt voluptate facilis eius ducimus fugit neque debitis. Dolorum esse fuga minima quaerat magnam excepturi officia nostrum provident earum qui corporis numquam asperiores temporibus, in et reprehenderit.' },
    { title: 'Are there any additional services or add-ons available for private chef experiences?', content: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Rem voluptates cumque nihil nostrum a accusamus assumenda asperiores, aliquid tempore similique optio aspernatur ad ea recusandae expedita  blanditiis? Harum totam adipisci asperiores velit doloremque consequuntur error optio autem quidem laboriosam! Voluptatem totam dolorem ipsam maiores corporis labore ratione! Temporibus, sunt? Nesciunt voluptate facilis eius ducimus fugit neque debitis. Dolorum esse fuga minima quaerat magnam excepturi officia nostrum provident earum qui corporis numquam asperiores temporibus, in et reprehenderit.' }
  ]

  showAllCard = false;
  arrowAngle = false;
  screenWidth!: number;

  constructor(private router: Router) {}

  @HostListener('window:resize', ['$event'])
  onResize(event: any): void {
    this.screenWidth = window.innerWidth <= 1024 ? 4 : this.data.length;
  }

  ngOnInit(): void {
    this.screenWidth = window.innerWidth <= 1024 ? 4 : this.data.length;
  }
  onBecomeChef() {
    this.router.navigate(['/cook-for-us/chef-app']);
  }

  showMoreCard() {
    this.showAllCard = !this.showAllCard;
    this.arrowAngle = !this.arrowAngle;
  }
}
