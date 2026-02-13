import { Route } from '@angular/router';
import { UserFeedbackComponent } from './user-feedback/user-feedback.component';

export const userFeedbackRoutes: Route[] = [
  { path: '', component: UserFeedbackComponent, data: { hasHideSearch: true, title: 'Share Your Experience - CookingGenie', metaDescription: 'Share your experience with CookingGenie! Provide valuable feedback to help us improve our services. We value your opinions and strive for excellence.' } },
];

export const userFeedbackRoutesDeclarations = [
  UserFeedbackComponent
];
