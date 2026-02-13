import { SkeletonLoaderComponent } from '@cookingenie/skeleton-loader';
import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FadeInDelay, IDietary } from '@cookingenie/utility';
import { IconsComponent } from '@cookingenie/icons';
import { FormArray, FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { debounceTime, distinctUntilChanged, timer } from 'rxjs';

@Component({
  selector: 'cg-dietary',
  standalone: true,
  imports: [CommonModule, IconsComponent, ReactiveFormsModule, FormsModule, SkeletonLoaderComponent],
  templateUrl: './dietary.component.html',
  styleUrls: ['./dietary.component.scss'],
  animations: [FadeInDelay]
})
export class DietaryComponent implements OnInit, OnChanges {

  @Input() title = 'Dietary restriction';
  @Input() subTitle = '';
  @Input() dietaryCollection: IDietary[] = [];
  @Output() emitFormValue = new EventEmitter();
  @Output() emitChanges = new EventEmitter();
  public dietaryForm!: FormGroup;
  public showSkeletonLoaderInIt = true;
  public isDietary = false;
  public setNoSelectedDietaryData: IDietary[] = [];

  constructor(
    private fb: FormBuilder,
  ) { }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes) {
      if (this.dietaryCollection != null) {
        this.initForm();
        this.setNoSelectedDietaryData = this.dietaryCollection;
        this.dietaryCollection?.forEach(x => this.addDietaryControls(x));
        timer(100).subscribe(() => this.showSkeletonLoaderInIt = false);

        if (this.dietaryForm) {
          this.emitFormValue.emit(this.dietaryForm.value);
          this.dietaryForm.value.dietaries.filter((item: any, index: number) => {
            if (item.name == 'other' && item.isSelected) {
              const control = this.getFromArrayControl(index);
              control.get('otherDescription')?.setValidators([Validators.required,Validators.maxLength(500),Validators.pattern(/^(?!\s*$).+/)]);
              control.get('otherDescription')?.updateValueAndValidity();
            }
          })
        }
      }
    }
  }

  ngOnInit(): void {
    if(this.dietaryCollection != null){
      this.getFromArrayControl(this.dietaryCollection.length - 1).get('otherDescription')?.valueChanges
      .pipe(debounceTime(400),
        distinctUntilChanged()
      ).subscribe(() => {
        this.emitChanges.emit(this.dietaryForm.value)
      })
    }
  }

  initForm(): void {
    this.dietaryForm = this.fb.group({
      dietaries: this.fb.array([]),
      isDietary: [false]
    });
  }

  get getControls() {
    return (<FormArray>this.dietaryForm.get('dietaries')).controls
  }

  public getFromArrayControl(index: number) {
    return (<FormArray>this.dietaryForm.get('dietaries')).at(index)
  }

  addDietaryControls(wData: IDietary) {
    (this.dietaryForm.get('dietaries') as FormArray).push(this.buildDietaryFormGroup(wData));
  }

  buildDietaryFormGroup(item: any): FormGroup {
    const controls = this.fb.group({
      dietaryId: item.dietaryId,
      isSelected: item.isSelected,
      name: item.name,
      otherDescription: item.otherDescription ? item.otherDescription : null,
      sequenceNo: item.sequenceNo
    });
    if (item.dietaryName === 'other') {
      controls.addControl('otherDescription', this.fb.control(item.otherDescription));
      if (item.isSelected) {
        controls.setValidators([Validators.required,Validators.maxLength(500),Validators.pattern(/^(?!\s*$).+/)]);
        controls.updateValueAndValidity();
      }
    }
    return controls;
  }

  onChangeDietaryRestrictions(item: any): void {
    if (!this.isDietary) {
      this.dietaryForm.get('dietaries')?.setValidators([Validators.required]);
      this.dietaryForm.get('dietaries')?.updateValueAndValidity();
    } else {
      this.dietaryForm.get('dietaries')?.clearValidators();
      this.dietaryForm.get('dietaries')?.updateValueAndValidity();
    }
  }

  onDietaryCheckboxChange(item: any, index: number): void {
    const control = this.getFromArrayControl(index);
    if (item.name == 'other') {
      if (item.isSelected) {
        control.get('otherDescription')?.setValidators([Validators.required,Validators.maxLength(500),Validators.pattern(/^(?!\s*$).+/)]);
        control.get('otherDescription')?.updateValueAndValidity();
      } else {
        control.get('otherDescription')?.setValue('');
        control.get('otherDescription')?.clearValidators();
        control.get('otherDescription')?.updateValueAndValidity();
      }
    }
    this.emitChanges.emit(this.dietaryForm.value);
  }

  onDietaryNotSelected(): void {
    this.dietaryForm.get('isDietary')?.setValue(!this.isDietary);
    this.isDietary = !this.isDietary;
    if (this.isDietary) {
      while ((<FormArray>this.dietaryForm.get('dietaries')).length !== 0) {
        (<FormArray>this.dietaryForm.get('dietaries')).removeAt(0)
      }
      this.setNoSelectedDietaryData.forEach((x: any) => {
        x.isSelected = false;
      })
      this.setNoSelectedDietaryData?.forEach(x => this.addDietaryControls(x));
      timer(100).subscribe(() => this.showSkeletonLoaderInIt = false);
    }
    else {
      while ((<FormArray>this.dietaryForm.get('dietaries')).length !== 0) {
        (<FormArray>this.dietaryForm.get('dietaries')).removeAt(0)
      }
      this.dietaryCollection?.forEach(x => this.addDietaryControls(x));
      timer(100).subscribe(() => this.showSkeletonLoaderInIt = false);
    }
  }
}

