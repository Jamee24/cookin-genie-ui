import { Component, Input } from '@angular/core';
import { EditCustomerService, SlideInOutAnimation, CustomerService } from '@cookingenie/utility';

@Component({
  selector: 'app-customer-profile-header',
  templateUrl: './customer-profile-header.component.html',
  styleUrls: ['./profile.scss'],
  animations: [SlideInOutAnimation],
})
export class CustomerProfileHeaderComponent {
  flagBar: boolean = false;
  @Input('InputCustomerId') customerId: any;
  customerData = null;
  editCustomerBar: boolean = false;
  public hasEditCustomerVisible = false;
  public customerEditData: any = null;
  public dietaryCollection = [];
  constructor(
    private editCustomerService: EditCustomerService,
    private customerService: CustomerService
  ) {
    this.editCustomerService.customerEditSubjectObs.subscribe(
      (f) => (this.editCustomerBar = f.flag)
    );
  }

  ngOnInit() {
    this.getCustomerDetail();
    this.getDietaryRestriction();
  }
  getCustomerDetail() {
    this.customerService.getCustomer(this.customerId).subscribe((result) => {
      this.customerData = result?.data;
    });
  }

  getDietaryRestriction(): void {
    this.customerService
      .getDietaryRestriction(this.customerId)
      .subscribe((result) => {
        this.dietaryCollection = result?.data.userDietaryDto;
      });
  }

  getSelectedDietaryItems(): any[] {
    return this.dietaryCollection.filter((item) => item.isSelected);
  }

  closeAsideComponent(event): void {
    if (event.apiCalled) {
      this.getCustomerDetail();
      this.getDietaryRestriction();
    }
    this.hasEditCustomerVisible = event.isClose;
    document.body.classList.remove('overflow-hidden');
  }
  toggleBar(data): void {
    this.hasEditCustomerVisible = !this.hasEditCustomerVisible;
    this.customerEditData = data;
    document.body.classList.add('overflow-hidden');
  }
  ngOnDestroy(): void {
    document.body.classList.remove('overflow-hidden');
  }
}
