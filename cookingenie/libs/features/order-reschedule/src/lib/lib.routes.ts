import { Route } from '@angular/router';
import { OrderRescheduleComponent } from './order-reschedule/order-reschedule.component';

export const orderRescheduleRoutes: Route[] = [
  { path: ':orderId', component: OrderRescheduleComponent, data: { title: 'Modify Address & Serving Date and Time | CookinGenie', metaDescription: '', hideSettingMenu: true } },
];

export const orderRescheduleRoutesDeclarations = [
  OrderRescheduleComponent
]
