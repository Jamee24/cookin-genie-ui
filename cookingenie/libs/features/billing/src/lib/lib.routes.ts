import { Route } from '@angular/router';
import { BillingComponent } from './billing/billing.component';

export const billingRoutes: Route[] = [
  { path: '', component: BillingComponent, data: { hasHideSearch: true, title: 'Manage Your Billing Information - CookingGenie', metaDescription: "Easily update and manage your billing information for CookingGenie services. Access your account settings to view and edit payment details securely." } },
];

export const billingRoutingDeclarations = [
  BillingComponent
];
