import { Route } from '@angular/router';
import { ModifyOrderComponent } from './modify-order/modify-order.component';
import { ModifyComboListComponent } from './modify-combo-list/modify-combo-list.component';
import { ModifyGenieDishesComponent } from './modify-genie-dishes/modify-genie-dishes.component';
import { ModifyComboComponent } from './modify-combo/modify-combo.component';
import { ModifyMealPrepComponent } from './modify-meal-prep/modify-meal-prep.component';

export const orderModifyRoutes: Route[] = [
  { path: ':orderId', component: ModifyOrderComponent, data: { title: 'Modify Order | CookinGenie', metaDescription: '', hideSettingMenu: true } }
];

export const orderModifyRoutesDeclarations = [
  ModifyOrderComponent,
  ModifyComboListComponent,
  ModifyGenieDishesComponent,
  ModifyComboComponent,
  ModifyMealPrepComponent,
];
