import { Route } from '@angular/router';
import { ModifyTipComponent } from './modify-tip/modify-tip.component';

export const modifyTipRoutes: Route[] = [
  { path: ':orderId', component: ModifyTipComponent, data: { title: 'Add/Update Order Tip | CookinGenie', metaDescription: ''} }
];

export const modifyTipRoutesDeclarations = [
  ModifyTipComponent
]
