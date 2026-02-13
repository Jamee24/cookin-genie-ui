import { Route } from '@angular/router';
import { GenieComponent } from './genie.component';
import { GeniesComponent } from './genies/genies.component';
import { TableListingComponent } from './table-listing/table-listing.component';
import { InactiveProfileModalComponent } from './inactive-profile-modal/inactive-profile-modal.component';
import { GenieProfileComponent } from './genie-profile/genie-profile/genie-profile.component';
import { CandidateHeaderInfoComponent } from './genie-profile/candidate-header-info/candidate-header-info.component';
import { CandidateInformationCardComponent } from './genie-profile/candidate-information-card/candidate-information-card.component';
import { CandidateMenusComponent } from './genie-profile/candidate-menus/candidate-menus.component';
import { ManageGenieAvailabilitiesComponent } from './genie-profile/manage-genie-availabilities/manage-genie-availabilities.component';
import { GenieBankDetailsComponent } from './genie-profile/genie-bank-details/genie-bank-details.component';
import { ProfileMenuComponent } from './genie-profile/profile-menu/profile-menu.component';
import { CheckboxGroupComponent } from './genie-profile/checkbox-group/checkbox-group.component';
import { ProfileOrderComponent } from './genie-profile/profile-order/profile-order.component';
import { UploadOrderImageComponent } from './genie-profile/upload-order-image/upload-order-image.component';
import { UpdateApplicationDetailComponent } from './genie-profile/update-application-detail/update-application-detail.component';
import { ProfileReviewComponent } from './genie-profile/profile-review/profile-review.component';
import { AdminManageReviewComponent } from './genie-profile/admin-manage-review/admin-manage-review.component';
import { GenieMealPrepListComponent } from './genie-profile/genie-meal-prep-list/genie-meal-prep-list.component';
import { OrderImageUploadComponent } from './genie-profile/order-image-upload/order-image-upload.component';

export const genieRoutes: Route[] = [
  {
    path: '',
    component: GenieComponent,
    children: [
      { path: '', pathMatch: 'full', redirectTo: '/genie/list' },
      { path: 'list/:tab', component: GeniesComponent },
      { path: 'profile/:id', component: GenieProfileComponent },
    ],
  },
];

export const GenieRoutingDeclarations = [
  GenieComponent,
  GeniesComponent,
  TableListingComponent,
  InactiveProfileModalComponent,
  GenieProfileComponent,
  CandidateHeaderInfoComponent,
  CandidateInformationCardComponent,
  CandidateMenusComponent,
  ManageGenieAvailabilitiesComponent,
  GenieBankDetailsComponent,
  ProfileMenuComponent,
  CheckboxGroupComponent,
  ProfileOrderComponent,
  UploadOrderImageComponent,
  UpdateApplicationDetailComponent,
  ProfileReviewComponent,
  AdminManageReviewComponent,
  GenieMealPrepListComponent,
  OrderImageUploadComponent
]
