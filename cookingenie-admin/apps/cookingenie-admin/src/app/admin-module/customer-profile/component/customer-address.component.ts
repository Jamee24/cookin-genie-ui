import {
  Component,
  OnInit,
  Input,
  ViewChild,
  ViewChildren,
  QueryList,
  OnDestroy,
} from '@angular/core';
import { SlideInOutAnimation, EditCustomerService, CustomerService } from '@cookingenie/utility';
import * as _ from 'lodash-es';
import { PopoverDirective } from 'ngx-bootstrap/popover';
import { ToastrService } from 'ngx-toastr';
import { Subject, takeUntil } from 'rxjs';
@Component({
  selector: 'app-customer-address',
  templateUrl: './customer-address.component.html',
  styleUrls: ['./customer-address.component.scss'],
  animations: [SlideInOutAnimation],
})
export class CustomerAddressComponent implements OnInit, OnDestroy {
  @ViewChild('addressInstructionPop') addressInstructionPop!: PopoverDirective;
  @ViewChildren(PopoverDirective) popovers!: QueryList<PopoverDirective>;
  @Input('InputCustomerId') customerId;
  address: any = [];
  trFlag = -1;
  addKitchenBar: boolean = false;
  public tempAddressInstruction: any;
  addressInstructionFlag = -1;
  public tempOrignalAddressInstruction: any;
  public hasSaveInstruction = false;
  public kitchenAccessories: string[] = [];
  public loadingAccessories = true;
  public selectedAddressId = '';
  private ngUnsubscribe$ = new Subject();
  constructor(
    public _customerService: CustomerService,
    private editCustomerService: EditCustomerService,
    private alertService: ToastrService
  ) {
    this.editCustomerService.addKitchenSubjectObs.subscribe(
      (f) => (this.addKitchenBar = f.flag)
    );
  }
  addKitchen(addressId: any): void {
    this.selectedAddressId = addressId
    this.editCustomerService.toggleEditKitchenBar({ customerId: this.customerId, addressId: addressId, flag: true });
  }
  ngOnInit() {
    this.getCustomerAddress();
  }

  getCustomerAddress() {
    this._customerService
      .getUserAddressById(this.customerId)
      .subscribe((result) => {
        this.address = result?.data;
        if (this.trFlag > -1 && this.selectedAddressId === this.address[this.trFlag].addressId) {
          this.toggleTrFun(this.trFlag, this.address[this.trFlag].addressId)
        }
      });
  }

  getKitchenInfo(value: any): any[] {
    return JSON.parse(value);
  }
  recallapi() {
    this.getCustomerAddress();
  }
  toggleTrFun(ind, id?: string): void {
    this.loadingAccessories = true;
    this.kitchenAccessories = [];
    this.trFlag = ind;
    if (id) {
      this.getKitchenAccessories(id);
    }
  }

  getKitchenAccessories(id: string): void {
    this._customerService.GetKitchenAccessories(id).pipe(takeUntil(this.ngUnsubscribe$)).subscribe(res => {
      if (res.data) {
        this.kitchenAccessories = res.data;
      }
      this.loadingAccessories = false;
    })
  }

  onShownAddressInstruction(instruction: any): void {
    this.hasSaveInstruction = false;
    this.tempOrignalAddressInstruction = _.cloneDeep(instruction);
    this.tempAddressInstruction = _.cloneDeep(instruction);
  }
  onHideAddressInstruction(item: any): void {
    if (!this.hasSaveInstruction) {
      item.addressInstruction = this.tempOrignalAddressInstruction;
      this.hasSaveInstruction = false;
    }
  }
  hideAllPopover(): void {
    this.popovers.forEach((popover: PopoverDirective) => {
      popover.hide();
    });
  }
  updateAddressInstruction(order): void {
    if (this.tempAddressInstruction) {
      this.hasSaveInstruction = true;
      order.specialInstruction = this.tempAddressInstruction;
      const model = {
        AddressId: order.addressId,
        Instruction: this.tempAddressInstruction,
      };
      this._customerService.updateInstruction(model)
        .pipe(takeUntil(this.ngUnsubscribe$))
        .subscribe((result) => {
          this.alertService.success('Address instruction successfully updated');
          this.addressInstructionFlag = -1;
        });
      this.hideAllPopover();
    } else {
      this.alertService.error('Please provide instruction');
    }
  }

  ngOnDestroy(): void {
    this.ngUnsubscribe$.next(true);
    this.ngUnsubscribe$.complete();
  }
}
