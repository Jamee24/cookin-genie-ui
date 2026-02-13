import { Route } from '@angular/router';
import { GiftComponent } from './gift.component';
import { PromotionGiftsComponent } from './promotion-gifts/promotion-gifts.component';
import { PurchasedGiftsComponent } from './purchased-gifts/purchased-gifts.component';
import { AddGiftCertificateComponent } from './components/add-gift-certificate/add-gift-certificate.component';
import { AssignGiftCertificateComponent } from './components/assign-gift-certificate/assign-gift-certificate.component';
import { PrintGiftCertificationComponent } from './components/print-gift-certification/print-gift-certification.component';
import { GiftCategoryModalComponent } from './components/gift-category-modal/gift-category-modal.component';
import { GiftTemplateModalComponent } from './components/gift-template-modal/gift-template-modal.component';

export const giftRoutes: Route[] = [
  {
    path: '',
    component: GiftComponent,
    children: [
      { path: '', redirectTo: '/gift-certificate/free', pathMatch: 'full' },
      { path: 'promotion', component: PromotionGiftsComponent },
      { path: 'purchased', component: PurchasedGiftsComponent },
    ],
  },
];


export const giftRoutingDeclarations = [
  GiftComponent,
  PromotionGiftsComponent,
  PurchasedGiftsComponent,
  AddGiftCertificateComponent,
  AssignGiftCertificateComponent,
  PrintGiftCertificationComponent,
  GiftCategoryModalComponent,
  GiftTemplateModalComponent,
]
