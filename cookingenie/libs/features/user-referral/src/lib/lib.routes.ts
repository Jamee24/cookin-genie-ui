import { Route } from '@angular/router';
import { ReferralsComponent } from './referrals/referrals.component';
import { InviteFriendFormComponent } from './invite-friend-form/invite-friend-form.component';

export const userReferralRoutes: Route[] = [
  { path: '', component: ReferralsComponent, data: { hasHideSearch: true, title: 'CookingGenie Referral Dashboard – Track & Earn Rewards', metaDescription: 'Manage your CookingGenie referrals, track rewards, and invite friends to enjoy home-cooked meals. Access your referral dashboard to start earning today!' } }
];

export const userReferralRoutesDeclarations = [
  ReferralsComponent,
  InviteFriendFormComponent
]
