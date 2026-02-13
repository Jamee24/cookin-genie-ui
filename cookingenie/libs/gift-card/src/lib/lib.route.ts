import { Route } from '@angular/router';
import { GiftCardDetailsComponent } from './gift-card-details/gift-card-details.component';
import { GiftCardPurchaseComponent } from './gift-card-purchase/gift-card-purchase.component';
import { GiftCardComponent } from './gift-card/gift-card.component';

export const giftCardRoutes: Route[] = [
  { path: '', component: GiftCardComponent, data: { hasHideSearch: true } },
  {
    path: 'all',
    component: GiftCardDetailsComponent,
    data: { hasHideSearch: true, pageRoute: 'gift-card' },
  },
  {
    path: ':categoryName/:GiftId',
    component: GiftCardPurchaseComponent,
    data: { hasHideSearch: true, pageRoute: 'gift-card' },
  },
];
