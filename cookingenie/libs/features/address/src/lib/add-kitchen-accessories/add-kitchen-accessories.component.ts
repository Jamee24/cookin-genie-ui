/* eslint-disable @typescript-eslint/no-explicit-any */
import { AfterViewInit, OnChanges, SimpleChanges } from '@angular/core';
import { ToastrService } from '@cookingenie/toastr';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CustomerAddressService, IKitchenAccessoriesInfo } from '@cookingenie/utility';

@Component({
  selector: 'cg-add-kitchen-accessories',
  templateUrl: './add-kitchen-accessories.component.html',
  styleUrls: ['./add-kitchen-accessories.component.scss'],
})
export class AddKitchenAccessoriesComponent implements OnChanges, AfterViewInit {
  @Input() kitchenAccessories: any;
  @Input() additionalInfo: IKitchenAccessoriesInfo[] = [];
  @Output() emitOnAddKitchenAccess = new EventEmitter();

  public kitchenAccesNameModel = '';
  public kitchenAccessCollection: string[] = [];
  public addMore = false;
  public kitchenAdditionalInfoCollection: IKitchenAccessoriesInfo[] = [];
  public isOtherSelected = false;
  public isLoading = true;
  public hasOtherDescriptionError = false;

  constructor(
    private readonly alertService: ToastrService,
    private readonly addressService: CustomerAddressService,
  ) { }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes) {
      if (this.kitchenAccessories) {
        this.kitchenAccessCollection = this.kitchenAccessories;
      }
    }
  }

  ngAfterViewInit(): void {
    this.getKitchenAccessories();
  }

  getKitchenAccessories(): void {
    this.addressService.GetkitchenInformation().subscribe({
      next: res => {
        if (res) {
          this.kitchenAdditionalInfoCollection = res.data;
          this.kitchenAdditionalInfoCollection.forEach(item => (item.value = ''));
          if (this.additionalInfo) {
            this.patchKitchenInfoValues();
          } else {
            this.isLoading = false;
          }
        }
      }, error: () => {
        this.alertService.error('Oops! something went worng.');
        this.isLoading = false;
      }
    })
  }

  patchKitchenInfoValues(): void {
    this.kitchenAdditionalInfoCollection.forEach(e => {
      const obj = this.additionalInfo.find(x => x.kitchenInformationId === e.kitchenInformationId);
      if (obj) {
        obj.options.forEach(op => {
          const idx = e.options.findIndex(d => d.id === op.id)
          if (idx > -1) {
            e.options[idx] = { ...op, isSelected: true }
            e.value = op.value
          }
        })
      }
    });
    this.isLoading = false;
  }

  addAccessOnSubmit(): void {
    const kichenAccess = this.kitchenAccesNameModel;
    this.kitchenAccessCollection.push(kichenAccess);
    this.emitOnAddKitchenAccess.emit(this.kitchenAccessCollection);
  }

  removeTag(index: number): void {
    this.kitchenAccessCollection.splice(index, 1);
    this.emitOnAddKitchenAccess.emit(this.kitchenAccessCollection);
  }

  getValAddNewKitchen() {
    if (this.kitchenAccesNameModel) {
      const result = this.kitchenAccesNameModel.split(' ').filter((s: any) => s).join(' ');
      if (result?.length >= 1) {
        this.addMore = true
      } else {
        this.addMore = false;
        this.alertService.error("Accessories name is not valid!")
      }
    }
  }

  handleSubmit() {
    const filterPayload = this.kitchenAdditionalInfoCollection.map(elm => {
      const filterOptions = elm.options.filter(op => op.isSelected);
      return filterOptions.length ? { ...elm, options: filterOptions } : null;
    }).filter(elm => elm !== null);
    return filterPayload as any;
  }

  handleOptionChange(item: IKitchenAccessoriesInfo, event: Event): void {
    const ev = (event.target as HTMLInputElement).value
    item.options.forEach(x => x.isSelected = x.value === ev);
  }

  handleChangeTextBox(text: string): void {
    this.kitchenAdditionalInfoCollection[0].options[0].value = text;
    this.kitchenAdditionalInfoCollection[0].options[0].isSelected = !!this.kitchenAdditionalInfoCollection[0].options[0].value;
  }

  handleInput(event: KeyboardEvent, item: any) {
    if (event.code === 'Space' && !item.length) {
      event.preventDefault();
    }
  }
}
