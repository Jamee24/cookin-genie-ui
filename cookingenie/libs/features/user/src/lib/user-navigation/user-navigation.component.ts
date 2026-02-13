import { Component } from '@angular/core';
import { Navigation } from '../user.type';

@Component({
  selector: 'cg-user-navigation',
  templateUrl: './user-navigation.component.html',
  styleUrls: ['./user-navigation.component.scss'],
})
export class UserNavigationComponent {

  public navigations: Navigation[] = [];

  constructor() {
    this.navigations = [
      { label: 'Order history', navLink: '/user/orders' },
      { label: 'Profile', navLink: '/user/my-profile' },
      { label: 'Favorite Chefs', navLink: '/user/favourite-chef' },
      { label: 'Password', navLink: '/user/change-password' },
      { label: 'Billing info', navLink: '/user/billing' },
      { label: 'Address and kitchen', navLink: '/user/address' },
      { label: 'Referrals', navLink: '/user/referrals' },
      { label: 'Dietary choices', navLink: '/user/food-preference' },
      { label: 'Reviews', navLink: '/user/feedback' }
    ]
  }
}
