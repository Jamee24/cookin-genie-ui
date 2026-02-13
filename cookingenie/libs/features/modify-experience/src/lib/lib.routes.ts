import { Route } from '@angular/router';
import { ModifyExperienceComponent } from './modify-experience/modify-experience.component';

export const modifyExperienceRoutes: Route[] = [
  { path: ':orderId', component: ModifyExperienceComponent, data: { title: 'Modify Deitary & Service Style | CookinGenie', metaDescription: '', hideSettingMenu: true } }
];

export const modifyExperienceRoutesDeclarations = [
  ModifyExperienceComponent
];
