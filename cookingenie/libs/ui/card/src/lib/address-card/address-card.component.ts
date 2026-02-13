import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IconsComponent } from '@cookingenie/icons';
import { Address, AddressTypeId, EMPTY_GUID } from '@cookingenie/utility';

export const DEFAULT_ADDRESS_ICON = 'other-location-filled';

@Component({
  selector: 'cg-address-card',
  standalone: true,
  imports: [
    CommonModule,
    IconsComponent,
    FormsModule
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './address-card.component.html',
  styleUrls: ['./address-card.component.scss'],
})
export class AddressCardComponent {

  @Input() set controlValue(val: Address) {
    this.ctrlValue = val;
    this.addressIcon = this.getIcon();
  };
  @Input() name = '';
  @Input() id = EMPTY_GUID;
  @Input() isDisabled = false;
  @Input() isEditable = false;
  @Input() index = 0;
  @Input() set selectedAddressId(val: string) {
    this._selectedAddressId = val;
    this.addressIcon = this.getIcon();
  };
  @Output() changeAddress$ = new EventEmitter<object>();

  addressType = AddressTypeId;
  addressIcon = DEFAULT_ADDRESS_ICON;
  _selectedAddressId: string = EMPTY_GUID;
  ctrlValue: Address | null = null;

  onAddressChange(value: Address): void {
    const obj = {
      value: value,
    }
    this.changeAddress$.emit(obj);
  }

  getIcon(): string {
    let iconName = DEFAULT_ADDRESS_ICON;

    if (!this.ctrlValue) {
      return iconName;
    }

    const isSelected = this.ctrlValue.addressId === this._selectedAddressId;

    switch(this.ctrlValue.addressTypeId) {
      case AddressTypeId.HOME:
        iconName = isSelected ? 'home-filled' : 'home-outline';
        break;
      case AddressTypeId.OFFICE:
        iconName = isSelected ? 'building-office-filled' : 'building-office';
        break;
      case AddressTypeId.OTHER:
        iconName = isSelected ? 'other-location-filled' : 'other-location-outline';
        break;
      case AddressTypeId.RENTAL:
        iconName = isSelected ? 'rental-filled' : 'rental-outline';
        break;
      case AddressTypeId.FRIENDS_FAMILY:
        iconName = isSelected ? 'friends-family-filled' : 'friends-family-outline';
        break;
    }

    return iconName;
  }
}
