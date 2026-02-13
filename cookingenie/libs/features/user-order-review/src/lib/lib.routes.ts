import { Route } from '@angular/router';
import { OrderReviewComponent } from './order-review/order-review.component';

export const userOrderReviewRoutes: Route[] = [
  { path: ':orderId', pathMatch: 'full', component: OrderReviewComponent, data: { title: 'Order Reviews | CookinGenie', metaDescription: '',} }
];

export const userOrderReviewRoutesDeclarations = [
  OrderReviewComponent
]
