import { Injectable } from '@angular/core';
import {
  ActivatedRouteSnapshot,
  RouterStateSnapshot,
  UrlTree,
  Router,
} from '@angular/router';
import { Observable } from 'rxjs';
import { WindowRef, RoleTypes } from '@cookingenie/utility';

@Injectable({
  providedIn: 'root',
})
export class SubAdminPermissionGuard {
  private roleTypes = RoleTypes;

  constructor(private router: Router) {}

  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot
  ):
    | Observable<boolean | UrlTree>
    | Promise<boolean | UrlTree>
    | boolean
    | UrlTree {
    if (
      WindowRef.identity &&
      WindowRef.identity.roleId === this.roleTypes.SubAdmin
    ) {
      let routeExist = WindowRef.identity.permissionList.some(
        (x) => x.state == route['_routerState'].url
      );
      if (!routeExist) {
        if (
          (WindowRef.identity.permissionList.some(
            (el) => el.state == '/customer'
          ) &&
            route['_routerState'].url == '/requested-dishes') ||
          route['_routerState'].url == '/customsms'
        ) {
          routeExist = true;
        }
        if (
          WindowRef.identity.permissionList.some((el) => el.name == 'Genie') &&
          route['_routerState'].url == '/notification'
        ) {
          routeExist = true;
        }
        if (
          WindowRef.identity.permissionList.some(
            (el) => el.name == 'Chef Specials'
          ) &&
          route['_routerState'].url == '/combo/list'
        ) {
          routeExist = true;
        }
        if (
          WindowRef.identity.permissionList.some(
            (el) => el.name == 'Gift Certificates'
          ) &&
          route['_routerState'].url.includes('/gift-certificate')
        ) {
          routeExist = true;
        }
        if (
          WindowRef.identity.permissionList.some(
            (el) => el.name == 'Menu Management'
          ) &&
          (route['_routerState'].url.includes('/menu-management') ||
            route['_routerState'].url == '/tags/list')
        ) {
          routeExist = true;
        }
        if (
          WindowRef.identity.permissionList.some(
            (el) => el.name == 'Manage Setting'
          ) &&
          (route['_routerState'].url.includes('/manageSchedular') ||
            route['_routerState'].url.includes('/manageHomePageMenuList'))
        ) {
          routeExist = true;
        }
        if (
          WindowRef.identity.permissionList.some(
            (el) => el.name == 'Payments'
          ) &&
          route['_routerState'].url.includes('/payments/disbursement')
        ) {
          routeExist = true;
        }
        if (
          WindowRef.identity.permissionList.some(
            (el) => el.name == 'Tip Of The Day'
          ) &&
          route['_routerState'].url == '/tip-of-the-day/list'
        ) {
          routeExist = true;
        }
        if (
          WindowRef.identity.permissionList.some(
            (el) => el.name == 'Referral'
          ) &&
          route['_routerState'].url == '/referral'
        ) {
          routeExist = true;
        }
        if (
          (WindowRef.identity.permissionList.some(
            (el) => el.name == 'Manage Setting'
          ) &&
            route['_routerState'].url == '/manageCGCommission') ||
          route['_routerState'].url == '/tipforgenie'
        ) {
          routeExist = true;
        }
        if (WindowRef.identity.permissionList.some(el => el.name == 'Meal Prep') && route['_routerState'].url == '/meal-prep/list') {
          routeExist = true;
        }
        if (
          WindowRef.identity.permissionList.some((el) => el.name == 'Genie') && route['_routerState'].url == '/genie/list/2'
        ) {
          routeExist = true;
        }
        if (
          WindowRef.identity.permissionList.some((el) => el.name == 'Genie') && route['_routerState'].url == '/genie/list/3'
        ) {
          routeExist = true;
        }
        if (
          WindowRef.identity.permissionList.some((el) => el.name == 'Genie') && route['_routerState'].url == '/genie/list/4'
        ) {
          routeExist = true;
        }
      }
      if (!routeExist) {
        this.router.navigate(['/unauthorize']);
        return false;
      }
    }
    return true;
  }
}
