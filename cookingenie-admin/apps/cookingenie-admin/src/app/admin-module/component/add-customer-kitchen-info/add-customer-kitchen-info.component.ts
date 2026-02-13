import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { Media, EditCustomerService, CustomerService } from '@cookingenie/utility';
import { Guid } from 'guid-typescript';
import { FormBuilder, FormGroup } from '@angular/forms';
import { IKitchenAccessoriesInfo } from '../../interfaces/address.interface';
import Swal from 'sweetalert2';
@Component({
  selector: 'app-add-customer-kitchen-info',
  templateUrl: './add-customer-kitchen-info.component.html',
  styleUrls: ['./add-customer-kitchen-info.component.scss'],
})
export class AddCustomerKitchenInfoComponent implements OnInit {
  customerId: any;
  addressId: any;
  index: number = 0;
  fileModel = [];
  addMore: boolean = false;
  public kitchenAccesNameModel = '';
  public kitchenAccessCollection: any[] = [];
  public kitchenInformation: IKitchenAccessoriesInfo[] = [];;
  public kitchenInfoForm!: FormGroup;
  public kitchenInfoData: IKitchenAccessoriesInfo[] = [];
  public otherDescriptionError: boolean = false;
  public showSkeletonLoader: boolean = true;
  public submitBtnDisable: boolean = false;
  @Output('emitListRefresh') private emitListRefresh = new EventEmitter<any>();
  images = [];
  constructor(
    private Media: Media,
    private fb: FormBuilder,
    private _alertService: ToastrService,
    private editCustomerService: EditCustomerService,
    private customerService: CustomerService
  ) {
    this.editCustomerService.addKitchenSubjectObs.subscribe((result) => {
      this.customerId = result.customerId;
      this.addressId = result.addressId;
    });
  }

  ngOnInit(): void {
    this.getKitchenImage();
  }

  onFileChange(event): void {
    if (event.target.files && event.target.files[0]) {
      var filesAmount = event.target.files.length;
      for (let i = 0; i < filesAmount; i++) {
        var reader = new FileReader();
        this.Media.uploadImages(event.target.files[i]).subscribe((result) => {
          if (result.data != null) {
            reader.readAsDataURL(event.target.files[0]);
            reader.onload = (_event) => {
              result.data.filePath = reader.result;
            };
            this.fileModel.push(result.data);
            this.images.push(result.data);
          }
        });
      }
    }
  }
  toggleBar(): void {
    this.editCustomerService.toggleEditKitchenBar({
      customerId: 0,
      flag: false,
    });
  }

  submit(): void {
    this.submitBtnDisable = true;
    const kitchenInfoPayload = this.kitchenInfoData.map(elm => {
      const filterOptions = elm.options.filter(op => op.isSelected);
      return filterOptions.length ? { ...elm, options: filterOptions } : null;
    }).filter(elm => elm !== null);

    const otherIndex = kitchenInfoPayload.findIndex(x => x.name === 'Other Kitchen Equipment');
    if (otherIndex > -1) {
      const idx = kitchenInfoPayload[otherIndex].options.findIndex(y => y.value === 'Other');
      if (idx > -1) {
        if (kitchenInfoPayload[otherIndex].options[idx].isSelected && kitchenInfoPayload[otherIndex].options[idx].otherDescription) {
          this.otherDescriptionError = false;
        } else {
          this.otherDescriptionError = true;
          kitchenInfoPayload[otherIndex].options.splice(idx);
          let selectedValues = '';
          kitchenInfoPayload[otherIndex].options.forEach(element => {
            if (element.isSelected) {
              selectedValues += (selectedValues ? ', ' : '') + element.value;
            }
          });
          kitchenInfoPayload[otherIndex].value = selectedValues;
        }
      } else {
        this.otherDescriptionError = false;
      }
    } else {
      this.otherDescriptionError = false;
    }

    if (this.otherDescriptionError) {
      this.submitBtnDisable = false;
      Swal.fire({
        icon: 'error',
        title: 'Oops...',
        text: 'Please add other description!',
        allowOutsideClick: false,
        allowEscapeKey: false,
      }).then((res) => {
        return;
      });
      return;
    }

    const model = {
      customerId: this.customerId,
      FileModel: this.fileModel,
      AddressId: this.addressId,
      KitchenAccessories: this.kitchenAccessCollection?.toString(),
      kitchenAccessoriesRequestModel: kitchenInfoPayload
    };

    this.customerService.kitchenImage(model).subscribe((result) => {
      this._alertService.success('Successfully inserted');
      this.toggleBar();
      this.emitListRefresh.emit();
    });
  }
  getKitchenImage(): void {
    this.customerService
      .getUserKichenImage(this.addressId)
      .subscribe((result) => {
        result?.data?.kitchenImage.forEach((x) => {
          this.images.push(x);
        });
        if (
          result?.data?.accessories != null &&
          result?.data?.accessories != ''
        ) {
          this.kitchenAccessCollection = result?.data?.accessories.split(',');
        }
        if (result?.data?.userKitchenInformation) {
          this.kitchenInformation = result?.data?.userKitchenInformation;
        }
        this.getKitchenInfo();
      });
  }

  getKitchenInfo() {
    this.customerService.getKitchenInformation().subscribe({
      next: (res) => {
        if (res) {
          this.kitchenInfoData = res.data;
          this.kitchenInfoData.forEach(item => (item.value = ''));
          if (this.kitchenInformation) {
            this.buildKitchenInfo();
          } else {
            this.showSkeletonLoader = false;
          }
        }
      }, error: () => {
        this._alertService.error('Oops! something went worng.');
        this.showSkeletonLoader = false;
      }
    })
  }

  buildKitchenInfo() {
    this.kitchenInfoData.forEach(ele => {
      const kitchenQues = this.kitchenInformation.find(x => x.kitchenInformationId === ele.kitchenInformationId);
      if (kitchenQues) {
        for (const option of kitchenQues.options) {
          const index = ele.options.findIndex(element => element.id === option.id)
          if (index !== -1) {
            ele.options[index] = { ...option, isSelected: true };
            if (kitchenQues.name === 'Other Kitchen Equipment') {
              ele.value = kitchenQues.options.map(ele => ele.value).join(',');
            }
            else {
              ele.value = option.value;
            }
          }
        }
      }
    });
    this.showSkeletonLoader = false;
  }

  handleOtherChange(op: any) {
    let selectedValues = '';
    const idx = this.kitchenInfoData.findIndex(idx => idx.name === 'Other Kitchen Equipment');
    this.kitchenInfoData[idx].options.forEach(element => {
      if (element.isSelected) {
        selectedValues += (selectedValues ? ', ' : '') + element.value;
      }
      if (element.value == 'Other' && !element.isSelected) {
        element.otherDescription = '';
      }
    });
    this.kitchenInfoData[idx].value = selectedValues;
  }

  handleOptionChange(item: IKitchenAccessoriesInfo, event: Event): void {
    const ev = (event.target as HTMLInputElement).value
    item.options.forEach(x => x.isSelected = x.value === ev);
  }

  handleTextChange(text: string): void {
    this.kitchenInfoData[0].options[0].value = text;
    this.kitchenInfoData[0].options[0].isSelected = !!this.kitchenInfoData[0].options[0].value;
  }

  addAccessOnSubmit(): void {
    var kichenAccess = this.kitchenAccesNameModel;
    this.kitchenAccessCollection.push(kichenAccess);
    this.kitchenAccesNameModel = '';
  }
  removeTag(index: number): void {
    this.kitchenAccessCollection.splice(index, 1);
  }
  getValAddNewKitchen(event: any) {
    if (this.kitchenAccesNameModel != '') {
      let result = this.kitchenAccesNameModel
        .split(' ')
        .filter((s: any) => s)
        .join(' ');
      if (result?.length >= 1) {
        this.addMore = true;
      } else {
        this.addMore = false;
        // this.alertService.error("Accessories name is not valid!")
      }
    }
  }

  removeImage(index, image): void {
    if (
      image.kitchenImageId != Guid.EMPTY &&
      image.kitchenImageId != undefined
    ) {
      this.customerService
        .RemoveKitchenImage(image.kitchenImageId)
        .subscribe((result) => {
          this._alertService.success('Successfully removed');
        });
    }
    this.images.splice(index, 1);
    this.fileModel = this.fileModel.filter((x) => x.name != image.name);
    /*this.fileModel.splice(index, 1);*/
  }

  handleInput(event, item) {
    if (event.which === 32 && !item.length)
      event.preventDefault();
  }

  addTagOnEnter(event): void {
    if (!this.kitchenAccesNameModel?.length) {
      event.preventDefault();
    } else {
      this.addAccessOnSubmit();
    }
  }
}
