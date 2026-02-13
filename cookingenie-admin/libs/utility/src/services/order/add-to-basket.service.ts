import { Injectable } from '@angular/core';
import { Guid } from 'guid-typescript';
import { ConfirmationDialogService } from '../others/confirmation-dialog.service';
import {
  ButtonTextClass,
  EncryptKey,
  DecryptKey,
} from '../../config/global.config';
import { BehaviorSubject, Observable } from 'rxjs';
import * as CryptoJS from 'crypto-js';
import { ZipCodeSearchService } from '../search/zip-code-search.service';
import { ZipcodeService } from '../search/zipcode.service';
import { zipSearchFilterModel } from '../../config/zip-search-filter-model';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { debounceTime, distinctUntilChanged } from 'rxjs/operators';
import * as moment from 'moment';
import { DeviceDetectorService } from 'ngx-device-detector';
import { SubjectBehaviourService } from '../others/subjectBehaviour.service';
import {
  BasketDataService
} from './basket-data.service';
import { HttpClient } from '@angular/common/http';
import Swal from 'sweetalert2';
import { HttpWrapperService, IHttpRequestOptions } from '../http-wrapper.service';

@Injectable({
  providedIn: 'root',
})
export class AddToBasketService {
  deviceInfo = null;
  currentBroswerDate: any;
  encryptKey = EncryptKey;
  decryptKey = DecryptKey;
  guidId: any;
  basketId: any = 0;
  previousGenieName: any = '';
  filterSearchData: zipSearchFilterModel = null;
  url: any;
  ipAddress: any = null;
  zipSearchFilterModel: zipSearchFilterModel;
  geniePage = false;
  browser: any;
  device: any;

  constructor(
    private _httpWrapper: HttpWrapperService,
    private http: HttpClient,
    private deviceService: DeviceDetectorService,
    private subjectBehaviourService: SubjectBehaviourService,
    private _alertService: ToastrService,
    private router: Router,
    public zipcodeService: ZipcodeService,
    private zipCodeSearchService: ZipCodeSearchService,
    private confirmationDialogService: ConfirmationDialogService,
    private basketDataService: BasketDataService
  ) {
    this.zipSearchFilterModel = new zipSearchFilterModel(
      this.zipcodeService.getZipCode
    );
    this.currentBroswerDate = moment().add(1, 'days').format('MM/DD/YYYY');

    this.filterSearchData =
      JSON.parse(localStorage.getItem('filters')) || this.zipSearchFilterModel;

    if (this.filterSearchData.zipCode) {
      this.zipCodeSearchService.setZipCodeList(this.filterSearchData);
    }

    this.router.events.subscribe((routerEvent: any) => {
      if (
        routerEvent.urlAfterRedirects &&
        typeof routerEvent.urlAfterRedirects === 'string'
      ) {
        this.url = routerEvent.urlAfterRedirects;
        if (routerEvent.urlAfterRedirects !== '/genie') {
          this.geniePage = false;
        } else {
          this.geniePage = true;
        }
      }
    });
    this.epicFunction();
  }

  epicFunction() {
    this.browser = this.deviceService.browser;

    if (this.deviceService.isMobile()) {
      this.device = 'Mobile';
    } else if (this.deviceService.isTablet()) {
      this.device = 'Tablet';
    } else if (this.deviceService.isDesktop()) {
      this.device = 'Desktop';
    }
  }

  /// FUNCTION CALLING //////////////////////////////////////////////////////////////////////////////////
  onAddToBasket(
    menuitemid,
    portiansize,
    price,
    genieId,
    itemName,
    genieName,
    filtVal?
  ) {
    if (localStorage.getItem('Guid') === null) {
      this.guidId = Guid.create().toString();
    } else {
      this.guidId = CryptoJS.AES.decrypt(
        localStorage.getItem('Guid'),
        this.encryptKey
      ).toString(CryptoJS.enc.Utf8);
    }

    this.subjectBehaviourService.ReOrderFunction(false);
    this.PostAddToCartItem(
      menuitemid,
      portiansize,
      price,
      genieId,
      itemName,
      genieName,
      filtVal
    );
  }

  GetIPAddress() {
    try {
      this.basketDataService.getIpClient().subscribe((res: any) => {
        this.ipAddress = res.ip;
        // this.PostAddToCartItem(menuitemid, portiansize, price, genieId, itemName, genieName, filtVal);
        const model = {
          IPAddress: this.ipAddress,
          Guid: this.guidId,
        };
        this.basketDataService.UpdateIPAddress(model).subscribe((result) => { });
      });
    } catch (e) { }
  }

  PostAddToCartItem(
    itemId,
    portiansize,
    price,
    genieId,
    itemName,
    genieName,
    filtVal?
  ) {
    const model = {
      GenieId: genieId,
      Guid: this.guidId,
      ItemId: itemId,
      PortionSize: portiansize,
      Price: price,
      Device: this.device,
      Browser: this.browser,
      CreatedOn: moment().format('MM/DD/YYYY h:mm:ss a'),
      IPAdress: this.ipAddress,
      SurveyMode: localStorage.getItem('mkt_src'),
    };

    this.basketDataService.post(model).subscribe(
      (result) => {
        const filterval = JSON.parse(JSON.stringify(filtVal));
        if (result.data === 1) {
          localStorage.setItem(
            'Guid',
            CryptoJS.AES.encrypt(this.guidId, this.encryptKey).toString()
          );
          this.zipSearchFilterModel.guid = this.guidId;
          filterval.guid = this.guidId;
          if (this.geniePage) {
            this.zipCodeSearchService.setZipCodeList(filterval);
          }

          this._alertService.success('Added ' + itemName + ' to the cart.');
          this.getBasketView(false);
          this.GetIPAddress();
        } else if (result.data === -1) {
          // Already have order in cart for 1 chef
          Swal.fire({
            title: '',
            text: 'Complete order with current selection or discard & begin a new order with a new genie. Each genie needs a separate order from you',
            icon: 'warning',
            showCancelButton: true,
            confirmButtonText: 'No',
            cancelButtonText: 'Yes',
          }).then((result) => {
            if (result.value) {
              //Do nothing
            } else if (result.dismiss === Swal.DismissReason.cancel) {
              this.basketDataService
                .deleteBasket(this.basketId)
                .subscribe((result) => {
                  this.SetTotalCount(null);
                  localStorage.removeItem('Guid');
                  let filters = JSON.parse(localStorage.getItem('filters'));
                  filters.guid = null;
                  this.onAddToBasket(
                    itemId,
                    portiansize,
                    price,
                    genieId,
                    itemName,
                    genieName,
                    filters
                  );
                });
            }
          });
        } else if (result.data === 0) {
          // Not allow to enter duplicate menu item in a same cart
          Swal.fire({
            title: '',
            text: itemName + ' has already been added to your cart.',
            icon: 'warning',
            showCancelButton: false,
            confirmButtonText: 'Ok',
          }).then((result) => {
            if (result.value) {
              //Do nothing
            }
          });
          //this.openConfirmationDialog(
          //    ModelTitleClass.alert,
          //    ModelMessageClass.duplicateitem.replace("@", itemName),
          //    false,
          //    ButtonTextClass.cancelButton,
          //    ButtonTextClass.okButton,
          //    popupsize,
          //    itemId,
          //    portiansize,
          //    price,
          //    genieId,
          //    itemName,
          //    genieName,
          //    filterval
          //);
        }
      },
      (error) => { });
  }

  public openConfirmationDialog(
    heading,
    massge,
    showcancel,
    cancelButtonText,
    okButtonText,
    popupsize,
    ItemId,
    portiansize,
    price,
    genieId,
    itemName,
    genieName,
    filterval
  ) {
    this.confirmationDialogService
      .confirm(
        heading,
        massge,
        okButtonText,
        cancelButtonText,
        popupsize,
        showcancel
      )
      .then((confirmed) =>
        this.ConfirmedYes(
          confirmed,
          ItemId,
          portiansize,
          price,
          genieId,
          itemName,
          genieName,
          okButtonText,
          filterval
        )
      )
      .catch(() => { });
  }

  ConfirmedYes(
    userInput,
    ItemId,
    portiansize,
    price,
    genieId,
    itemName,
    genieName,
    okButtonText,
    filterval
  ) {
    if (userInput && okButtonText === ButtonTextClass.yesButton) {
      this.basketDataService.deleteBasket(this.basketId).subscribe((result) => {
        this.SetTotalCount(null);
        localStorage.removeItem('Guid');
        let filters = JSON.parse(localStorage.getItem('filters'));
        filters.guid = null;
        this.onAddToBasket(
          ItemId,
          portiansize,
          price,
          genieId,
          itemName,
          genieName,
          filters
        );
      });
    }
  }

  getBasketView(flag) {
    if (localStorage.getItem('Guid') != null) {
      this.basketDataService
        .get(
          CryptoJS.AES.decrypt(
            localStorage.getItem('Guid'),
            this.encryptKey
          ).toString(CryptoJS.enc.Utf8)
        )
        .subscribe((result) => {
          if (result.data.basketDetails != null) {
            if (result.data.basketDetails.length > 0) {
              this.SetTotalCount(result.data);
              this.basketId = result.data.id;
              this.previousGenieName = result.data.genieName;
            } else {
              this.SetTotalCount(null);
              if (!this.geniePage) {
                let filters = JSON.parse(localStorage.getItem('filters'));
                this.zipCodeSearchService.setZipCodeList(filters);
                if (
                  this.url == '/checkout/cooking-date' ||
                  this.url == '/genie/confirmation' ||
                  this.url == '/checkout/address' ||
                  this.url == '/checkout/payment' ||
                  this.url == '/user/setpassword'
                ) {
                  this.router.navigate(['genie']);
                } else {
                  this.router.navigate([this.url]);
                }
              }
            }
          } else {
            this.SetTotalCount(result.data);
            if (!this.geniePage) {
              let filters = JSON.parse(localStorage.getItem('filters'));
              this.zipCodeSearchService.setZipCodeList(filters);
              if (
                this.url == '/checkout/cooking-date' ||
                this.url == '/genie/confirmation' ||
                this.url == '/checkout/address' ||
                this.url == '/checkout/payment' ||
                this.url == '/user/setpassword'
              ) {
                this.router.navigate(['genie']);
              } else {
                this.router.navigate([this.url]);
              }
            } else {
              if (
                this.url == '/checkout/cooking-date' ||
                this.url == '/genie/confirmation' ||
                this.url == '/checkout/address' ||
                this.url == '/checkout/payment'
              ) {
                this.router.navigate(['genie']);
              } else {
                this.router.navigate([this.url]);
              }
            }
          }
        });
    } else {
      if (flag === true) {
        if (this.url != '/') {
          this.SetTotalCount(null);
        }

        if (this.url.indexOf('/user') == 0) {
        } else if (this.url.indexOf('/genie/dish') == 0) {
        } else if (this.url.indexOf('/genie/profile') == 0) {
        } else if (this.url.indexOf('/genie') == 0) {
          let filters = JSON.parse(localStorage.getItem('filters'));
          this.zipCodeSearchService.setZipCodeList(filters);
        } else {
          this.router.navigate(['genie']);
        }
      }
    }
  }

  BasketRescheduleView(model: any) {
    this.basketDataService
      .GetBasketRescheduleView(model)
      .subscribe((result) => {
        if (result.data.basketDetails != null) {
          if (result.data.basketDetails.length > 0) {
            this.SetTotalCount(result.data);
            this.basketId = result.data.id;
            this.previousGenieName = result.data.genieName;
          }
        }
      });
  }

  removeMenuItem(genieId, id, dishName) {
    this.basketDataService
      .deleteBasketMenuItem(id)
      .pipe(debounceTime(2500), distinctUntilChanged())
      .subscribe((result) => {
        if (!result.data) {
          localStorage.removeItem('Guid');
          this.SetTotalCount(null);
        }
        this._alertService.warning('Removed ' + dishName + ' from your cart.');
        this.getBasketView(true);
        if (this.url.indexOf('/genie') == 0) {
          let filters = JSON.parse(localStorage.getItem('filters'));
          this.zipCodeSearchService.setZipCodeList(filters);
        }
      });
  }

  updateBasketMenuItem(id, menuItemId, portionSize, price) {
    var model = {
      Id: id,
      PortionSize: portionSize,
      ItemId: menuItemId,
      Price: price,
    };
    this.basketDataService.updateBasket(model).subscribe((result) => {
      if (result.data) {
        this.getBasketView(true);
        let filterval = JSON.parse(localStorage.getItem('filters'));
        this.zipCodeSearchService.setZipCodeList(filterval);
      }
    });
  }

  ///////////////////////////////////// SUBJECT & BEHAVIOUR //////////////////////////////////////////////////
  TotalCount = new BehaviorSubject(null);
  GetBasketCount = this.TotalCount.asObservable();

  SetTotalCount(basket: any) {
    this.TotalCount.next(basket);
  }

  initializeCart(isFoodDetailPage, url) {
    if (localStorage.getItem('Guid') != null) {
      this.basketDataService
        .get(
          CryptoJS.AES.decrypt(
            localStorage.getItem('Guid'),
            this.encryptKey
          ).toString(CryptoJS.enc.Utf8)
        )
        .subscribe((result) => {
          if (result.data != null) {
            if (result.data.id > 0) {
              this.getBasketView(false);
              if (isFoodDetailPage) {
                this.router.navigateByUrl(url);
              } else {
                this.router.navigateByUrl(url);
              }
            } else {
              if (isFoodDetailPage) {
                this.router.navigateByUrl(url);
              } else {
                this.router.navigate(['/genie']);
              }
            }
          } else {
            if (isFoodDetailPage) {
              this.router.navigateByUrl(url);
            } else {
              this.router.navigate(['/genie']);
            }
          }
        });
    } else {
      if (localStorage.getItem('CookingGenie_AuthToken') != null) {
        this.basketDataService.UserInitializeCart().subscribe((result) => {
          if (result.data.item2 != '') {
            localStorage.setItem(
              'Guid',
              CryptoJS.AES.encrypt(
                result.data.item2,
                this.encryptKey
              ).toString()
            );
            this.initializeCart(isFoodDetailPage, url);
          }
        });
      }
      if (isFoodDetailPage) {
        this.router.navigateByUrl(url);
      } else {
        this.router.navigateByUrl(url);
      }
    }
  }
  cartOrderRidirect() {
    if (localStorage.getItem('Guid') != null) {
      this.basketDataService
        .get(
          CryptoJS.AES.decrypt(
            localStorage.getItem('Guid'),
            this.encryptKey
          ).toString(CryptoJS.enc.Utf8)
        )
        .subscribe((result) => {
          this.SetTotalCount(result.data);
          sessionStorage.removeItem('order-redirct');
        });
    } else {
      if (localStorage.getItem('CookingGenie_AuthToken') != null) {
        this.basketDataService.UserInitializeCart().subscribe((result) => {
          if (result.data.item2 !== '') {
            localStorage.setItem(
              'Guid',
              CryptoJS.AES.encrypt(
                result.data.item2,
                this.encryptKey
              ).toString()
            );
            this.cartOrderRidirect();
          }
        });
      }
    }
  }

  post(basketMenuItem) {
    let url = 'basket';
    let options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = basketMenuItem;
    return this._httpWrapper.post(options);
  }

  get(guid): Observable<any> {
    let url = 'Basket/guid/' + guid;
    let options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.get(options);
  }
  GetBasketRescheduleView(data: any) {
    let url = 'basket/BasketRescheduleView/' + data;
    let options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.get(options);
  }

  CloneOrder(id): Observable<any> {
    let url = 'Basket/CloneOrder/' + id;
    let options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.get(options);
  }

  basketExistsDetail(guid): Observable<any> {
    let url = 'Basket/basketExistsDetail/' + guid;
    let options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.get(options);
  }

  UpdateIPAddress(data: any) {
    let url = 'Basket/updateipaddress';
    let options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.post(options);
  }

  deleteBasketMenuItem(id: any): Observable<any> {
    let url = 'basket/basketdetailId/' + id;
    let options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.delete(options);
  }

  deleteBasket(id: any): Observable<any> {
    let url = 'Basket/DeleteCart/' + id;
    let options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.delete(options);
  }

  deleteBasketByGuid(id: any): Observable<any> {
    let url = 'Basket/DeleteCartByGuid/' + id;
    let options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.delete(options);
  }

  updateBasket(data: any): Observable<any> {
    let url = 'Basket';
    let options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.put(options);
  }

  updateBasketHeader(data: any): Observable<any> {
    let url = 'Basket/header';
    let options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.put(options);
  }

  UserInitializeCart(): Observable<any> {
    var model = {
      BrowerKey: localStorage.getItem('Guid'),
    };
    let url = 'Basket/initializeCart';
    let options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = model;
    return this._httpWrapper.post(options);
  }

  getIpClient() {
    return this.http.get(
      'https://cors-anywhere.herokuapp.com/http://api.ipify.org/?format=json'
    );
  }
}
