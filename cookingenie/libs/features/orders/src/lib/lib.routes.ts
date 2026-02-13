import { Route } from '@angular/router';
import { OrdersComponent } from './orders/orders.component';
import { OrderItemComponent } from './order-item/order-item.component';
import { OrderDetailComponent } from './order-detail/order-detail.component';

export const ordersRoutes: Route[] = [
  { path: '', component: OrdersComponent, data: { hasHideSearch: true, title: 'View Your Orders - CookingGenie', metaDescription: 'Easily track and manage your CookingGenie orders in one place. Check the status, view order history, and manage upcoming meals with just a click!' } },
  { path: ':id', component: OrderDetailComponent, data: { hasHideSearch: true, title: 'View Your Orders - CookingGenie', metaDescription: 'Easily track and manage your CookingGenie orders in one place. Check the status, view order history, and manage upcoming meals with just a click!', hideSettingMenu: true } },
];

export const ordersRoutingDeclarations = [
  OrdersComponent,
  OrderDetailComponent,
  OrderItemComponent
];
