import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { Subscription } from 'rxjs';
import { ToastrService } from '@cookingenie/toastr';
import { DietaryComponent } from '@cookingenie/dietary';
import { EMPTY_GUID, FoodPreferenceService, IDietary, TokenService } from '@cookingenie/utility';

@Component({
  selector: 'cg-user-dietary',
  templateUrl: './user-dietary.component.html',
  styleUrls: ['./user-dietary.component.scss'],
})
export class UserDietaryComponent implements OnInit, OnDestroy {
  @ViewChild('dietaryFormComponentRef', { static: false })
  dietaryFormComponentRef!: DietaryComponent;
  dietaryCollection: IDietary[] = [];
  currentUserId = EMPTY_GUID;
  payload = {
    customerId: '',
    isDietaryRestriction: false,
    foodPreferences: '',
    Dietaries: [],
  };

  sub$ = new Subscription();

  constructor(
    private tokenService: TokenService,
    private alertService: ToastrService,
    private foodPreferenceService: FoodPreferenceService
  ) {}

  ngOnInit(): void {
    this.getLoggedInUserDetail();
  }

  getLoggedInUserDetail(): void {
    if (this.tokenService.exists()) {
      const details = this.tokenService.getLoggedInDetail();
      if (details) {
        const data = JSON.parse(details);
        this.currentUserId = data?.userId;
        this.payload.customerId = this.currentUserId;
      }
      this.getAllDietary(this.currentUserId);
    }
  }

  getAllDietary(id: string): void {
    this.sub$.add(
      this.foodPreferenceService.getDietaryRestriction(id).subscribe((res) => {
        if (res && res.data) {
          this.dietaryCollection = res.data.userDietaryDto;
        }
      })
    );
  }

  getFoodPreferenceData(event: string[]): void {
    if (event) {
      this.payload.foodPreferences = event.toString();
    }
  }

  onSubmit(): void {
    if(!this.dietaryFormComponentRef.dietaryForm.valid){
      this.alertService.error('Please enter other description!');
      return;
    }
    this.payload.Dietaries = this.dietaryFormComponentRef.dietaryForm.value.dietaries;
    this.payload.isDietaryRestriction = this.dietaryFormComponentRef.dietaryForm.value.isDietary;

    const dietaryModel = {
      foodPreferences: this.payload.foodPreferences.toString(),
      updateDietaryRestrictionModel: this.payload.Dietaries.map(
        (dietary: IDietary) => {
          return {
            id: this.currentUserId,
            dietaryId: dietary.dietaryId,
            name: dietary.name,
            isSelected: dietary.isSelected,
            otherDescription: dietary.otherDescription,
            isDietaryAdded: !this.payload.isDietaryRestriction,
            sequwnceNumber: dietary.sequenceNo,
          };
        }
      ),
    };

    this.sub$.add(
      this.foodPreferenceService
        .updateDietary(dietaryModel)
        .subscribe({
          next: (res) => {
            if (res) {
              this.alertService.success('Dietary choices added successfully');
            }
          }
        })
    );
  }

  ngOnDestroy(): void {
    this.sub$.unsubscribe();
  }
}
