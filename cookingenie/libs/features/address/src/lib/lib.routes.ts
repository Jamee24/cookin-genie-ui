import { Route } from '@angular/router';
import { AddressComponent } from './address/address.component';
import { AddKitchenAccessoriesComponent } from './add-kitchen-accessories/add-kitchen-accessories.component';
import { AddAddressComponent } from './add-address/add-address.component';
import { ManageAddressComponent } from './manage-address/manage-address.component';
import { AddKitchenImagesComponent } from './add-kitchen-images/add-kitchen-images.component';

export const addressRoutes: Route[] = [
  { path: '', component: AddressComponent, data: { hasHideSearch: true, title: 'Manage Your Address Information - CookingGenie', metaDescription: 'Easily update and manage your address details on CookingGenie for seamless service. Keep your information accurate to enjoy uninterrupted home-cooked meal deliveries.' } },
  {
    path: 'add', component: ManageAddressComponent, data: { hideSettingMenu: true, hasHideSearch: true, title: 'Manage Your Address Information - CookingGenie', metaDescription: 'Easily update and manage your address details on CookingGenie for seamless service. Keep your information accurate to enjoy uninterrupted home-cooked meal deliveries.' }
  },
  {
    path: 'update/:addressId', component: ManageAddressComponent, data: { hideSettingMenu: true, hasHideSearch: true, title: 'Manage Your Address Information - CookingGenie', metaDescription: 'Easily update and manage your address details on CookingGenie for seamless service. Keep your information accurate to enjoy uninterrupted home-cooked meal deliveries.' }
  }
];

export const addressRoutesDeclarations = [
  AddressComponent,
  ManageAddressComponent,
  AddAddressComponent,
  AddKitchenImagesComponent,
  AddKitchenAccessoriesComponent,
]
