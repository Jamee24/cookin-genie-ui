import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IconsComponent } from '@cookingenie/icons';
import { ButtonModule } from '@cookingenie/button';
import { TagComponent } from '@cookingenie/tag';
import { Address, AddressTypeId } from '@cookingenie/utility';

@Component({
  selector: 'cg-address-kitchen-card',
  standalone: true,
  imports: [CommonModule, IconsComponent, ButtonModule, TagComponent],
  templateUrl: './address-kitchen-card.component.html',
  styleUrls: ['./address-kitchen-card.component.scss'],
})
export class AddressKitchenCardComponent implements OnInit {

  @Input() data!: Address;
  @Input() iconName = 'home-filled';
  @Input() index = 0;
  @Output() changeAddressCard$ = new EventEmitter<object>();
  public kitchenAccessories: string[] = [];
  public showMore = false;
  public maxNumber = 3;

  ngOnInit(): void {
    this.getKitchenAccessories();
  }

  getKitchenAccessories(): void {
    if (this.data.kitchenAccessories) {
      this.kitchenAccessories = this.data.kitchenAccessories.split(',');
    }
  }

  onAddressCardChange(type: string): void {
    const obj = {
      value: this.data,
      type: type
    }
    this.changeAddressCard$.emit(obj);
  }

  get icon(): string {
    let iconName = 'other-location-filled';
    if (!this.data) {
      return iconName;
    }
    switch (this.data.addressTypeId) {
      case AddressTypeId.HOME:
        iconName = 'home-filled';
        break;
      case AddressTypeId.OFFICE:
        iconName = 'building-office-filled';
        break;
      case AddressTypeId.OTHER:
        iconName = 'other-location-filled';
        break;
      case AddressTypeId.RENTAL:
        iconName = 'rental-filled';
        break;
      case AddressTypeId.FRIENDS_FAMILY:
        iconName = 'friends-family-filled';
        break;
    }
    return iconName;
  }

}
